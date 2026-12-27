
(function () {
    "use strict";

    var ABAS = ["mensagem", "link"];
    var requisicaoLink = 0;

    var EXEMPLOS = {
        mensagem: "Olá, aqui é da central de segurança do seu banco. Detectamos uma movimentação suspeita na sua conta. Informe agora o código que enviamos por SMS para evitar o bloqueio.",
        link: "https://b\u0430nco-seguro.example/atualizar-cadastro"
    };

    var ROTULOS_RISCO = {
        baixo: "Baixo risco",
        cuidado: "Atenção",
        suspeito: "Suspeito",
        alto: "Alto risco"
    };

    function criar(tag, classe, texto) {
        var e = document.createElement(tag);
        if (classe) e.className = classe;
        if (texto !== undefined) e.textContent = texto;
        return e;
    }

    function esvaziar(no) {
        while (no.firstChild) no.removeChild(no.firstChild);
    }

    function mostrarSugestaoDominio(container, sugestao) {
        if (!sugestao) return;

        var aviso = criar("div", "resultado-aviso-dominio");
        aviso.setAttribute("role", "note");

        aviso.appendChild(
            criar("strong", "resultado-aviso-titulo", "Você quis dizer " + sugestao.dominio + "?")
        );

        aviso.appendChild(
            criar(
                "p",
                "resultado-aviso-texto",
                "O endereço informado parece estar sem o final \".br\". Nossa base reconhece " +
                sugestao.dominio +
                " como domínio associado à marca " +
                sugestao.marca +
                ". Confira o endereço antes de continuar."
            )
        );

        container.appendChild(aviso);
    }

    function mostrarResultado(container, r) {
        esvaziar(container);

        if (!r || r.vazio) {
            container.appendChild(
                criar("p", "resultado-vazio", (r && r.resumo) || "Nada para analisar.")
            );
            return;
        }

        var cartao = criar("div", "resultado risco-" + r.nivel);

        mostrarSugestaoDominio(cartao, r.sugestao);

        var topo = criar("div", "resultado-topo");
        topo.appendChild(
            criar("h3", "resultado-nivel", ROTULOS_RISCO[r.nivel] || "Resultado")
        );
        topo.appendChild(
            criar(
                "span",
                "resultado-pontos",
                r.pontos + (r.pontos === 1 ? " ponto" : " pontos")
            )
        );

        cartao.appendChild(topo);
        cartao.appendChild(criar("p", "resultado-resumo", r.resumo));

        if (r.sinais && r.sinais.length) {
            cartao.appendChild(
                criar("h4", "resultado-subtitulo", "O que chamou atenção")
            );

            var lista = criar("ul", "lista-sinais");

            r.sinais.forEach(function (s) {
                var item = criar("li", "sinal");
                item.appendChild(criar("strong", "sinal-titulo", s.titulo));
                item.appendChild(criar("p", "sinal-explicacao", s.explicacao));
                lista.appendChild(item);
            });

            cartao.appendChild(lista);
        } else {
            cartao.appendChild(
                criar("p", "resultado-vazio", "Nenhum sinal conhecido foi encontrado.")
            );
        }

        container.appendChild(cartao);
    }

    function formatarData(data) {
        if (!data) return "Não informado";

        var valor = new Date(data);

        if (Number.isNaN(valor.getTime())) {
            return "Não informado";
        }

        return new Intl.DateTimeFormat("pt-BR", {
            dateStyle: "short",
            timeStyle: "short"
        }).format(valor);
    }

    function adicionarCampoRdap(container, titulo, valor) {
        var item = criar("div", "rdap-campo");
        item.appendChild(criar("dt", "rdap-rotulo", titulo));
        item.appendChild(criar("dd", "rdap-valor", valor || "Não informado"));
        container.appendChild(item);
    }

    function normalizarDominioRdap(dominio) {
        if (typeof dominio !== "string") {
            return "";
        }

        return dominio
            .trim()
            .toLowerCase()
            .replace(/\.$/, "");
    }

    function mostrarPainelSimilaridade(container, dominio) {
        esvaziar(container);

        container.appendChild(
            criar("h4", "rdap-titulo", "Dados públicos de registro")
        );

        container.appendChild(
            criar(
                "p",
                "rdap-mensagem",
                "Este endereço apresenta semelhança com um domínio popular e pode ser uma tentativa de imitação. Os dados públicos do domínio de referência não pertencem ao endereço informado e, por isso, não serão exibidos aqui. O domínio suspeito pode possuir um registro próprio."
            )
        );

        adicionarCampoRdap(
            container,
            "Domínio informado",
            dominio
        );

        container.appendChild(
            criar(
                "p",
                "rdap-origem",
                "A análise de risco foi realizada pelo motor do Rastro, independentemente dos dados de registro."
            )
        );
    }

    function mostrarResultadoRdap(container, resposta, dominioEsperado) {
        esvaziar(container);

        container.appendChild(
            criar("h4", "rdap-titulo", "Dados públicos de registro")
        );

        var dominioConsultado = normalizarDominioRdap(dominioEsperado);
        var dominioResposta = normalizarDominioRdap(
            resposta && resposta.dominio
        );

        var dominioDados = normalizarDominioRdap(
            resposta && resposta.dados && resposta.dados.dominio
        );

        if (
            dominioConsultado &&
            (
                (dominioResposta && dominioResposta !== dominioConsultado) ||
                (dominioDados && dominioDados !== dominioConsultado)
            )
        ) {
            esvaziar(container);

            container.appendChild(
                criar("h4", "rdap-titulo", "Dados públicos de registro")
            );

            container.appendChild(
                criar(
                    "p",
                    "rdap-mensagem",
                    "A resposta do serviço de registro não corresponde ao domínio analisado. Por segurança, os dados recebidos foram descartados e não serão apresentados como se pertencessem a este endereço."
                )
            );

            adicionarCampoRdap(
                container,
                "Domínio consultado",
                dominioConsultado
            );

            return;
        }

        if (!resposta || !resposta.ok || !resposta.dados) {
            var mensagem = resposta && resposta.mensagem
                ? resposta.mensagem
                : "Não foi possível obter os dados públicos de registro neste momento.";

            container.appendChild(
                criar("p", "rdap-mensagem", mensagem)
            );

            adicionarCampoRdap(
                container,
                "Domínio consultado",
                dominioConsultado || (resposta && resposta.dominio)
            );

            return;
        }

        var dados = resposta.dados;
        var campos = criar("dl", "rdap-lista");

        adicionarCampoRdap(
            campos,
            "Domínio consultado",
            dominioConsultado
        );

        adicionarCampoRdap(
            campos,
            "Nome informado pelo registro",
            dados.nomeRegistrado || dados.dominio
        );

        adicionarCampoRdap(
            campos,
            "Data de criação",
            formatarData(dados.dataCriacao)
        );

        adicionarCampoRdap(
            campos,
            "Última atualização",
            formatarData(dados.ultimaAtualizacao)
        );

        adicionarCampoRdap(
            campos,
            "Expiração",
            formatarData(dados.dataExpiracao)
        );

        adicionarCampoRdap(
            campos,
            "DNSSEC",
            dados.dnssec === true
                ? "Ativado"
                : dados.dnssec === false
                    ? "Não identificado como ativado"
                    : "Não informado"
        );

        container.appendChild(campos);

        if (dados.status && dados.status.length) {
            container.appendChild(
                criar("h5", "rdap-subtitulo", "Status do domínio")
            );

            var listaStatus = criar("ul", "rdap-lista-itens");

            dados.status.forEach(function (status) {
                listaStatus.appendChild(
                    criar("li", "", status)
                );
            });

            container.appendChild(listaStatus);
        }

        if (dados.nameservers && dados.nameservers.length) {
            container.appendChild(
                criar("h5", "rdap-subtitulo", "Servidores DNS")
            );

            var listaServidores = criar("ul", "rdap-lista-itens");

            dados.nameservers.forEach(function (servidor) {
                listaServidores.appendChild(
                    criar("li", "", servidor)
                );
            });

            container.appendChild(listaServidores);
        }

        if (resposta.servidor) {
            var origem = "Servidor RDAP: ";

            try {
                origem += new URL(resposta.servidor).hostname;
            } catch (erro) {
                origem += "servidor consultado";
            }

            container.appendChild(
                criar("p", "rdap-origem", origem)
            );
        }
    }

    function ativarAba(nome, moverFoco) {
        if (ABAS.indexOf(nome) === -1) nome = ABAS[0];

        ABAS.forEach(function (n) {
            var aba = document.getElementById("aba-" + n);
            var painel = document.getElementById(n);
            var ativa = n === nome;

            aba.setAttribute("aria-selected", ativa ? "true" : "false");
            aba.tabIndex = ativa ? 0 : -1;
            painel.hidden = !ativa;

            if (ativa && moverFoco) aba.focus();
        });
    }

    function abaDoHash() {
        return window.location.hash.replace("#", "");
    }

    function guardarNoHash(nome) {
        try {
            history.replaceState(null, "", "#" + nome);
        } catch (e) {}
    }

    function iniciarAbas() {
        ABAS.forEach(function (n, i) {
            var aba = document.getElementById("aba-" + n);

            aba.addEventListener("click", function () {
                ativarAba(n);
                guardarNoHash(n);
            });

            aba.addEventListener("keydown", function (ev) {
                var destino = null;

                if (ev.key === "ArrowRight") {
                    destino = ABAS[(i + 1) % ABAS.length];
                }

                if (ev.key === "ArrowLeft") {
                    destino = ABAS[(i - 1 + ABAS.length) % ABAS.length];
                }

                if (destino) {
                    ev.preventDefault();
                    ativarAba(destino, true);
                    guardarNoHash(destino);
                }
            });
        });

        window.addEventListener("hashchange", function () {
            if (ABAS.indexOf(abaDoHash()) !== -1) {
                ativarAba(abaDoHash());
            }
        });

        ativarAba(
            ABAS.indexOf(abaDoHash()) !== -1 ? abaDoHash() : ABAS[0]
        );
    }

    function analisarMensagemUI(texto) {
        return analisarMensagem(texto);
    }

    function analisarLinkUI(texto) {
        if (typeof analisarLink !== "function") {
            return {
                vazio: true,
                resumo: "O analisador de link ainda está em construção."
            };
        }

        return analisarLink(texto);
    }

    function iniciarFormulario(nome, analisar) {
        var campo = document.getElementById("entrada-" + nome);
        var resultado = document.getElementById("resultado-" + nome);

        function executar() {
            mostrarResultado(resultado, analisar(campo.value));
        }

        document.getElementById("analisar-" + nome).addEventListener("click", executar);

        document.getElementById("exemplo-" + nome).addEventListener("click", function () {
            campo.value = EXEMPLOS[nome];
            executar();
        });

        document.getElementById("limpar-" + nome).addEventListener("click", function () {
            campo.value = "";
            esvaziar(resultado);
            campo.focus();
        });

        if (campo.tagName === "INPUT") {
            campo.addEventListener("keydown", function (ev) {
                if (ev.key === "Enter") executar();
            });
        }
    }

    function iniciarFormularioLink() {
        var campo = document.getElementById("entrada-link");
        var resultado = document.getElementById("resultado-link");

        async function executar() {
            requisicaoLink++;

            var identificador = requisicaoLink;
            var analise = analisarLinkUI(campo.value);

            mostrarResultado(resultado, analise);

            if (!analise || analise.vazio || !analise.dominio) {
                return;
            }

            var possuiSimilaridade = Array.isArray(analise.sinais) &&
                analise.sinais.some(function (sinal) {
                    return sinal.id === "similaridade_dominio";
                });

            if (possuiSimilaridade) {
                var painelSimilaridade = criar("section", "rdap-painel");
                painelSimilaridade.setAttribute("aria-label", "Informações de registro do domínio semelhante");
                painelSimilaridade.setAttribute("aria-live", "polite");

                mostrarPainelSimilaridade(
                    painelSimilaridade,
                    analise.dominio
                );

                resultado.appendChild(painelSimilaridade);
                return;
            }

            if (
                !window.tldts ||
                typeof window.tldts.getDomain !== "function" ||
                typeof window.consultarDominioRdap !== "function"
            ) {
                return;
            }

            var dominioRegistravel = window.tldts.getDomain(
                analise.dominio,
                {
                    allowPrivateDomains: true
                }
            );

            if (!dominioRegistravel) {
                return;
            }

            dominioRegistravel = normalizarDominioRdap(dominioRegistravel);

            if (!dominioRegistravel) {
                return;
            }

            var painel = criar("section", "rdap-painel");
            painel.setAttribute("aria-label", "Dados públicos de registro do domínio");
            painel.setAttribute("aria-live", "polite");

            painel.appendChild(
                criar("h4", "rdap-titulo", "Dados públicos de registro")
            );

            painel.appendChild(
                criar("p", "rdap-carregando", "Consultando informações públicas do domínio...")
            );

            resultado.appendChild(painel);

            try {
                var resposta = await window.consultarDominioRdap(
                    dominioRegistravel
                );

                if (identificador !== requisicaoLink) {
                    return;
                }

                mostrarResultadoRdap(
                    painel,
                    resposta,
                    dominioRegistravel
                );
            } catch (erro) {
                if (identificador !== requisicaoLink) {
                    return;
                }

                mostrarResultadoRdap(
                    painel,
                    {
                        ok: false,
                        status: "erro_consulta",
                        dominio: dominioRegistravel,
                        mensagem: "O Rastro não conseguiu concluir a consulta RDAP neste momento."
                    },
                    dominioRegistravel
                );
            }
        }

        document.getElementById("analisar-link").addEventListener("click", executar);

        document.getElementById("exemplo-link").addEventListener("click", function () {
            campo.value = EXEMPLOS.link;
            executar();
        });

        document.getElementById("limpar-link").addEventListener("click", function () {
            requisicaoLink++;
            campo.value = "";
            esvaziar(resultado);
            campo.focus();
        });

        campo.addEventListener("keydown", function (ev) {
            if (ev.key === "Enter") executar();
        });
    }

    iniciarAbas();
    iniciarFormulario("mensagem", analisarMensagemUI);
    iniciarFormularioLink();
})();
