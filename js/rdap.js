
(function () {
    "use strict";

    const ENDPOINT_BOOTSTRAP = "https://data.iana.org/rdap/dns.json";
    const TEMPO_LIMITE = 8000;
    const TEMPO_CACHE = 24 * 60 * 60 * 1000;

    let cacheBootstrap = null;
    let cacheBootstrapExpiraEm = 0;
    let requisicaoBootstrap = null;

    function normalizarDominio(dominio) {
        const valor = String(dominio || "")
            .trim()
            .toLowerCase()
            .replace(/\.$/, "");

        if (
            !valor ||
            valor.length > 253 ||
            /\s/.test(valor) ||
            /[\/?#:@\\]/.test(valor)
        ) {
            return null;
        }

        let hostname;

        try {
            hostname = new URL("http://" + valor).hostname.toLowerCase();
        } catch (erro) {
            return null;
        }

        if (!hostname || hostname.length > 253) {
            return null;
        }

        const rotulos = hostname.split(".");

        if (
            rotulos.length < 2 ||
            rotulos.some(function (rotulo) {
                return (
                    !rotulo ||
                    rotulo.length > 63 ||
                    !/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(rotulo)
                );
            })
        ) {
            return null;
        }

        return hostname;
    }

    function criarControlador(tempoLimite) {
        if (typeof AbortController !== "function") {
            return null;
        }

        const controlador = new AbortController();

        const temporizador = setTimeout(function () {
            controlador.abort();
        }, tempoLimite);

        return {
            signal: controlador.signal,
            cancelar: function () {
                clearTimeout(temporizador);
            }
        };
    }

    async function buscarJson(url, fetchFn, tempoLimite) {
        const controle = criarControlador(tempoLimite);

        if (!controle) {
            return {
                ok: false,
                status: "indisponivel",
                dados: null
            };
        }

        try {
            const resposta = await fetchFn(url, {
                method: "GET",
                headers: {
                    Accept: "application/rdap+json, application/json"
                },
                signal: controle.signal
            });

            if (!resposta || typeof resposta.status !== "number") {
                return {
                    ok: false,
                    status: "resposta_invalida",
                    dados: null
                };
            }

            if (resposta.status === 404) {
                return {
                    ok: false,
                    status: "nao_encontrado",
                    dados: null
                };
            }

            if (resposta.status === 429) {
                return {
                    ok: false,
                    status: "limite_consulta",
                    dados: null
                };
            }

            if (!resposta.ok) {
                return {
                    ok: false,
                    status: "indisponivel",
                    dados: null
                };
            }

            let dados;

            try {
                dados = await resposta.json();
            } catch (erro) {
                return {
                    ok: false,
                    status: "resposta_invalida",
                    dados: null
                };
            }

            return {
                ok: true,
                status: "encontrado",
                dados: dados
            };
        } catch (erro) {
            if (erro && erro.name === "AbortError") {
                return {
                    ok: false,
                    status: "tempo_esgotado",
                    dados: null
                };
            }

            return {
                ok: false,
                status: "erro_rede",
                dados: null
            };
        } finally {
            controle.cancelar();
        }
    }

    function validarBootstrap(dados) {
        return Boolean(
            dados &&
            typeof dados === "object" &&
            Array.isArray(dados.services)
        );
    }

    async function obterBootstrap(fetchFn, tempoLimite) {
        if (
            cacheBootstrap &&
            Date.now() < cacheBootstrapExpiraEm
        ) {
            return {
                ok: true,
                dados: cacheBootstrap
            };
        }

        if (requisicaoBootstrap) {
            return requisicaoBootstrap;
        }

        requisicaoBootstrap = (async function () {
            const resultado = await buscarJson(
                ENDPOINT_BOOTSTRAP,
                fetchFn,
                tempoLimite
            );

            if (!resultado.ok) {
                return resultado;
            }

            if (!validarBootstrap(resultado.dados)) {
                return {
                    ok: false,
                    status: "bootstrap_invalido",
                    dados: null
                };
            }

            cacheBootstrap = resultado.dados;
            cacheBootstrapExpiraEm = Date.now() + TEMPO_CACHE;

            return {
                ok: true,
                dados: cacheBootstrap
            };
        })();

        try {
            return await requisicaoBootstrap;
        } finally {
            requisicaoBootstrap = null;
        }
    }

    function localizarServidoresRdap(dominio, bootstrap) {
        const rotulos = dominio.split(".");
        let melhorCorrespondencia = 0;
        let servidores = [];

        bootstrap.services.forEach(function (servico) {
            if (
                !Array.isArray(servico) ||
                !Array.isArray(servico[0]) ||
                !Array.isArray(servico[1])
            ) {
                return;
            }

            const entradas = servico[0];
            const urls = servico[1];

            entradas.forEach(function (entrada) {
                if (typeof entrada !== "string") {
                    return;
                }

                const sufixo = entrada
                    .toLowerCase()
                    .replace(/^\./, "")
                    .split(".");

                if (sufixo.length > rotulos.length) {
                    return;
                }

                const inicio = rotulos.length - sufixo.length;
                const correspondencia = rotulos
                    .slice(inicio)
                    .join(".") === sufixo.join(".");

                if (!correspondencia) {
                    return;
                }

                if (sufixo.length > melhorCorrespondencia) {
                    melhorCorrespondencia = sufixo.length;
                    servidores = urls;
                }
            });
        });

        if (!melhorCorrespondencia) {
            return [];
        }

        return servidores
            .filter(function (url) {
                if (typeof url !== "string") {
                    return false;
                }

                try {
                    return new URL(url).protocol === "https:";
                } catch (erro) {
                    return false;
                }
            })
            .sort(function (a, b) {
                return a.localeCompare(b);
            });
    }

    function obterEvento(eventos, acao) {
        if (!Array.isArray(eventos)) {
            return null;
        }

        const evento = eventos.find(function (item) {
            return (
                item &&
                String(item.eventAction || "").toLowerCase() === acao
            );
        });

        return evento && evento.eventDate
            ? evento.eventDate
            : null;
    }

    function normalizarNomesServidores(nomesServidores) {
        if (!Array.isArray(nomesServidores)) {
            return [];
        }

        return nomesServidores
            .filter(function (servidor) {
                return (
                    servidor &&
                    typeof servidor.ldhName === "string"
                );
            })
            .map(function (servidor) {
                return servidor.ldhName.toLowerCase();
            });
    }

    function normalizarStatus(status) {
        if (!Array.isArray(status)) {
            return [];
        }

        return status.filter(function (item) {
            return typeof item === "string";
        });
    }

    function normalizarResposta(dados, dominio) {
        if (
            !dados ||
            typeof dados !== "object" ||
            dados.objectClassName !== "domain"
        ) {
            return null;
        }

        const dominioConsultado = normalizarDominio(dominio);

        if (!dominioConsultado) {
            return null;
        }

        let nomeRegistrado = dominioConsultado;

        if (typeof dados.ldhName === "string" && dados.ldhName.trim()) {
            nomeRegistrado = normalizarDominio(dados.ldhName);

            if (!nomeRegistrado || nomeRegistrado !== dominioConsultado) {
                return null;
            }
        }

        const eventos = Array.isArray(dados.events)
            ? dados.events
            : [];

        const dnssec = dados.secureDNS &&
            typeof dados.secureDNS === "object"
            ? dados.secureDNS
            : null;

        return {
            dominio: dominioConsultado,
            nomeRegistrado: nomeRegistrado,
            dataCriacao: obterEvento(eventos, "registration"),
            ultimaAtualizacao: obterEvento(eventos, "last changed"),
            dataExpiracao: obterEvento(eventos, "expiration"),
            status: normalizarStatus(dados.status),
            nameservers: normalizarNomesServidores(
                dados.nameservers
            ),
            dnssec: dnssec
                ? Boolean(dnssec.delegationSigned)
                : null
        };
    }

    function resultadoErro(status, mensagem, dominio) {
        return {
            ok: false,
            status: status,
            dominio: dominio || null,
            mensagem: mensagem,
            dados: null
        };
    }

    async function consultarDominioRdap(dominio, opcoes) {
        const configuracao = opcoes || {};

        const fetchFn = configuracao.fetch || (
            typeof fetch === "function" ? fetch : null
        );

        const tempoLimite = Number.isFinite(configuracao.timeoutMs)
            ? Math.max(1, configuracao.timeoutMs)
            : TEMPO_LIMITE;

        const dominioNormalizado = normalizarDominio(dominio);

        if (!dominioNormalizado) {
            return resultadoErro(
                "dominio_invalido",
                "O Rastro recebeu um domínio inválido para consulta."
            );
        }

        if (typeof fetchFn !== "function") {
            return resultadoErro(
                "indisponivel",
                "O Rastro não conseguiu iniciar a consulta neste ambiente.",
                dominioNormalizado
            );
        }

        if (typeof AbortController !== "function") {
            return resultadoErro(
                "indisponivel",
                "Não foi possível controlar o tempo desta consulta.",
                dominioNormalizado
            );
        }

        const bootstrap = await obterBootstrap(
            fetchFn,
            tempoLimite
        );

        if (!bootstrap.ok) {
            const mensagens = {
                tempo_esgotado: "A descoberta dos servidores RDAP ultrapassou o tempo limite.",
                erro_rede: "O Rastro não conseguiu acessar a lista de servidores RDAP.",
                limite_consulta: "A descoberta dos servidores RDAP atingiu temporariamente o limite de consultas.",
                bootstrap_invalido: "A lista de servidores RDAP recebida possui um formato inválido.",
                resposta_invalida: "Não foi possível interpretar a lista de servidores RDAP."
            };

            return resultadoErro(
                bootstrap.status,
                mensagens[bootstrap.status] || "Não foi possível localizar os servidores RDAP.",
                dominioNormalizado
            );
        }

        const servidores = localizarServidoresRdap(
            dominioNormalizado,
            bootstrap.dados
        );

        if (!servidores.length) {
            return resultadoErro(
                "servidor_nao_encontrado",
                "Não foi possível localizar um serviço RDAP para esta extensão de domínio.",
                dominioNormalizado
            );
        }

        let ultimoStatus = "indisponivel";

        for (const servidor of servidores) {
            const baseUrl = servidor.endsWith("/")
                ? servidor
                : servidor + "/";

            const urlConsulta = baseUrl +
                "domain/" +
                encodeURIComponent(dominioNormalizado);

            const resposta = await buscarJson(
                urlConsulta,
                fetchFn,
                tempoLimite
            );

            if (resposta.ok) {
                const dadosNormalizados = normalizarResposta(
                    resposta.dados,
                    dominioNormalizado
                );

                if (!dadosNormalizados) {
                    ultimoStatus = "resposta_invalida";
                    continue;
                }

                return {
                    ok: true,
                    status: "encontrado",
                    dominio: dominioNormalizado,
                    servidor: servidor,
                    mensagem: "Consulta concluída pelo Rastro.",
                    dados: dadosNormalizados
                };
            }

            ultimoStatus = resposta.status;

            if (
                ultimoStatus === "nao_encontrado" ||
                ultimoStatus === "limite_consulta" ||
                ultimoStatus === "tempo_esgotado"
            ) {
                break;
            }
        }

        const mensagens = {
            nao_encontrado: "Não há registro público de domínio referente a este endereço no serviço RDAP consultado. Isso não significa, por si só, que o link seja fraudulento.",
            limite_consulta: "O Rastro atingiu temporariamente o limite de consultas. Tente novamente mais tarde.",
            tempo_esgotado: "A consulta ultrapassou o tempo limite. Tente novamente mais tarde.",
            resposta_invalida: "Não foi possível interpretar os dados recebidos.",
            erro_rede: "O Rastro não conseguiu acessar os dados neste momento. Verifique sua conexão e tente novamente."
        };

        return resultadoErro(
            ultimoStatus,
            mensagens[ultimoStatus] || "O Rastro não conseguiu concluir a consulta. Tente novamente mais tarde.",
            dominioNormalizado
        );
    }

    function limparCacheBootstrap() {
        cacheBootstrap = null;
        cacheBootstrapExpiraEm = 0;
        requisicaoBootstrap = null;
    }

    const raiz = typeof window !== "undefined"
        ? window
        : globalThis;

    raiz.consultarDominioRdap = consultarDominioRdap;

    if (
        typeof module !== "undefined" &&
        module.exports
    ) {
        module.exports = {
            consultarDominioRdap: consultarDominioRdap,
            normalizarDominio: normalizarDominio,
            normalizarResposta: normalizarResposta,
            localizarServidoresRdap: localizarServidoresRdap,
            limparCacheBootstrap: limparCacheBootstrap
        };
    }
})();
