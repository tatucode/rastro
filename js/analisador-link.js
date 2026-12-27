
(function () {
    "use strict";

    const TLDTS = (typeof module !== "undefined" && module.exports)
        ? require("./vendor/tldts.umd.min.js")
        : (typeof window !== "undefined" ? window.tldts : null);

    if (
        !TLDTS ||
        typeof TLDTS.getDomain !== "function" ||
        typeof TLDTS.getSubdomain !== "function"
    ) {
        throw new Error(
            "Rastro: biblioteca tldts não carregada ou incompatível."
        );
    }

    const LIMITE_CUIDADO_LINK = 1;
    const LIMITE_SUSPEITO_LINK = 3;
    const LIMITE_ALTO_LINK = 6;
    const TAMANHO_MAXIMO_URL = 2000;
    const DISTANCIA_MAXIMA_BKTREE = 2;
    const DISTANCIA_MAXIMA_SIMILARIDADE = 1;
    const TAMANHO_MINIMO_SIMILARIDADE = 4;
    const CAMINHO_INDICE = "../data/tranco/bktree.json";

    const CONFUSAVEIS = {
        "\u0430": "a",
        "\u0432": "b",
        "\u0441": "c",
        "\u0435": "e",
        "\u043d": "h",
        "\u0456": "i",
        "\u0458": "j",
        "\u043a": "k",
        "\u043c": "m",
        "\u043e": "o",
        "\u0440": "p",
        "\u0455": "s",
        "\u0442": "t",
        "\u0445": "x",
        "\u0443": "y",
        "\u04bb": "h",
        "\u0501": "d",
        "\u051b": "q",
        "\u051d": "w",
        "\u03bf": "o",
        "\u03b1": "a",
        "\u03b5": "e",
        "\u03b9": "i",
        "\u03ba": "k",
        "\u03bd": "v",
        "\u03c1": "p",
        "\u03c4": "t",
        "\u03c5": "u",
        "\u03c7": "x"
    };

    const EQUIVALENCIAS_VISUAIS = {
        "0": "o",
        "1": "l",
        "3": "e",
        "5": "s",
        "7": "t",
        "8": "b",
        "i": "l"
    };

    const ENCURTADORES = [
        "bit.ly",
        "tinyurl.com",
        "cutt.ly",
        "t.ly",
        "is.gd",
        "rb.gy",
        "ow.ly",
        "shorturl.at",
        "tiny.cc",
        "rebrand.ly",
        "buff.ly"
    ];

    const TLDS_COMUNS_EM_GOLPE = [
        "top",
        "xyz",
        "click",
        "icu",
        "buzz",
        "site",
        "online",
        "link",
        "cfd",
        "sbs"
    ];

    const PALAVRAS_DE_GOLPE =
        /(atualiz[a-z]*|cadastro|seguranca|verific[a-z]*|confirm[a-z]*|regulariz[a-z]*|desbloque[a-z]*|libera[a-z]*|resgat[a-z]*|premio|promocao|suporte|urgente)/g;

    const RESUMOS_LINK = {
        alto:
            "Esse endereço apresenta sinais fortes de risco. Não abra. Se precisar acessar o serviço, digite o endereço oficial diretamente no navegador ou utilize o aplicativo.",

        suspeito:
            "Esse endereço apresenta vários indicadores que merecem atenção. Evite acessá-lo até confirmar sua origem por um canal oficial.",

        cuidado:
            "Esse endereço apresenta uma característica que merece atenção. Isso não significa necessariamente que seja fraudulento, mas confira sua origem antes de continuar.",

        baixo:
            "Não encontramos sinais conhecidos de fraude neste endereço. Isso não garante que o site seja seguro. Confira se o domínio corresponde ao serviço que você pretende acessar."
    };

    let indiceSimilaridade = null;
    let carregamentoIndice = null;
    let estadoIndice = "carregando";

    function vazio(resumo) {
        return {
            nivel: "baixo",
            pontos: 0,
            sinais: [],
            resumo: resumo,
            vazio: true
        };
    }

    function semAcento(texto) {
        return String(texto)
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
    }

    function normalizarRotulo(texto) {
        return semAcento(String(texto).toLowerCase())
            .replace(/[^a-z0-9]/g, "");
    }

    function normalizarSimilaridade(texto) {
        return normalizarRotulo(texto).replace(
            /[013578i]/g,
            function (caractere) {
                return EQUIVALENCIAS_VISUAIS[caractere] || caractere;
            }
        );
    }

    function safeDecode(texto) {
        try {
            return decodeURIComponent(texto);
        } catch (erro) {
            return texto;
        }
    }

    function extrairHostBruto(texto) {
        let valor = String(texto).trim();

        valor = valor.replace(
            /^[a-z][a-z0-9+.-]*:\/\//i,
            ""
        );

        const fim = valor.search(/[\/?#]/);

        if (fim !== -1) {
            valor = valor.slice(0, fim);
        }

        const arroba = valor.lastIndexOf("@");

        if (arroba !== -1) {
            valor = valor.slice(arroba + 1);
        }

        if (valor.charAt(0) !== "[") {
            valor = valor.replace(/:\d*$/, "");
        }

        return valor.toLowerCase().replace(/\.$/, "");
    }

    function esqueleto(host) {
        let resultado = "";

        for (const caractere of semAcento(host)) {
            resultado += CONFUSAVEIS[caractere] || caractere;
        }

        return resultado;
    }

    function analisarAlfabeto(host) {
        let misturado = false;
        let naoLatinoNaoMapeado = false;

        const trocas = [];

        function obterAlfabeto(caractere) {
            const codigo = caractere.codePointAt(0);

            if (
                (codigo >= 0x0041 && codigo <= 0x007a) ||
                (codigo >= 0x00c0 && codigo <= 0x024f) ||
                (codigo >= 0x1e00 && codigo <= 0x1eff)
            ) {
                return "latino";
            }

            if (codigo >= 0x0370 && codigo <= 0x03ff) {
                return "grego";
            }

            if (codigo >= 0x0400 && codigo <= 0x052f) {
                return "cirilico";
            }

            if (codigo >= 0x0530 && codigo <= 0x058f) {
                return "armenio";
            }

            return null;
        }

        host.split(".").forEach(function (rotulo) {
            let possuiLatino = false;
            let possuiOutroAlfabeto = false;

            for (const caractere of rotulo) {
                const alfabeto = obterAlfabeto(caractere);

                if (alfabeto === "latino") {
                    possuiLatino = true;
                    continue;
                }

                if (!alfabeto) {
                    continue;
                }

                possuiOutroAlfabeto = true;

                if (CONFUSAVEIS[caractere]) {
                    const jaIdentificado = trocas.some(function (troca) {
                        return troca.letra === caractere;
                    });

                    if (!jaIdentificado) {
                        trocas.push({
                            letra: caractere,
                            parece: CONFUSAVEIS[caractere]
                        });
                    }
                } else {
                    naoLatinoNaoMapeado = true;
                }
            }

            if (possuiLatino && possuiOutroAlfabeto) {
                misturado = true;
            }
        });

        return {
            suspeito: misturado || trocas.length > 0,
            misturado: misturado,
            naoLatinoNaoMapeado: naoLatinoNaoMapeado,
            trocas: trocas
        };
    }

    function obterDadosDominio(host) {
        const dominio = TLDTS.getDomain(host, {
            allowPrivateDomains: true
        });

        const subdominio = TLDTS.getSubdomain(host, {
            allowPrivateDomains: true
        });

        return {
            principal: dominio || host,
            subdominio: subdominio || "",
            quantidadeSubdominios: subdominio
                ? subdominio.split(".").length
                : 0
        };
    }

    function nivelPorPontos(pontos) {
        if (pontos >= LIMITE_ALTO_LINK) {
            return "alto";
        }

        if (pontos >= LIMITE_SUSPEITO_LINK) {
            return "suspeito";
        }

        if (pontos >= LIMITE_CUIDADO_LINK) {
            return "cuidado";
        }

        return "baixo";
    }

    function adicionarSinal(sinais, sinal) {
        const existente = sinais.some(function (item) {
            return item.id === sinal.id;
        });

        if (!existente) {
            sinais.push(sinal);
        }
    }

    function somarPontos(sinais) {
        return sinais.reduce(function (total, sinal) {
            return total + sinal.pontos;
        }, 0);
    }

    function montarResultado(sinais, dominio) {
        const pontos = somarPontos(sinais);

        sinais.sort(function (a, b) {
            return b.pontos - a.pontos;
        });

        const nivel = nivelPorPontos(pontos);

        return {
            nivel: nivel,
            pontos: pontos,
            sinais: sinais,
            resumo: RESUMOS_LINK[nivel],
            vazio: false,
            dominio: dominio || "",
            sugestao: null
        };
    }

    function distanciaLevenshtein(a, b) {
        const primeira = String(a);
        const segunda = String(b);

        if (primeira === segunda) {
            return 0;
        }

        if (!primeira.length) {
            return segunda.length;
        }

        if (!segunda.length) {
            return primeira.length;
        }

        let anterior = Array.from(
            { length: segunda.length + 1 },
            function (_, indice) {
                return indice;
            }
        );

        for (let i = 1; i <= primeira.length; i++) {
            const atual = [i];

            for (let j = 1; j <= segunda.length; j++) {
                const custo = primeira[i - 1] === segunda[j - 1]
                    ? 0
                    : 1;

                atual[j] = Math.min(
                    atual[j - 1] + 1,
                    anterior[j] + 1,
                    anterior[j - 1] + custo
                );
            }

            anterior = atual;
        }

        return anterior[segunda.length];
    }

    function validarIndice(indice) {
        if (
            !indice ||
            indice.algoritmo !== "levenshtein" ||
            !Array.isArray(indice.nos) ||
            !Number.isInteger(indice.raiz) ||
            indice.raiz < 0 ||
            indice.raiz >= indice.nos.length
        ) {
            return false;
        }

        return indice.nos.every(function (no) {
            if (
                !no ||
                typeof no.chave !== "string" ||
                !Array.isArray(no.dominios) ||
                !no.filhos ||
                typeof no.filhos !== "object"
            ) {
                return false;
            }

            return Object.entries(no.filhos).every(function (entrada) {
                const distancia = Number(entrada[0]);
                const filho = entrada[1];

                return (
                    Number.isInteger(distancia) &&
                    distancia >= 0 &&
                    Number.isInteger(filho) &&
                    filho >= 0 &&
                    filho < indice.nos.length
                );
            });
        });
    }

    async function carregarIndiceSimilaridade() {
        if (indiceSimilaridade) {
            return true;
        }

        if (carregamentoIndice) {
            return carregamentoIndice;
        }

        carregamentoIndice = (async function () {
            try {
                let indice;

                if (
                    typeof module !== "undefined" &&
                    module.exports
                ) {
                    const fs = require("fs");
                    const path = require("path");

                    const caminho = path.join(
                        __dirname,
                        "..",
                        "data",
                        "tranco",
                        "bktree.json"
                    );

                    indice = JSON.parse(
                        fs.readFileSync(caminho, "utf8")
                    );
                } else {
                    const urlIndice = new URL(
                        CAMINHO_INDICE,
                        window.location.href
                    );

                    const resposta = await fetch(urlIndice, {
                        method: "GET",
                        headers: {
                            Accept: "application/json"
                        },
                        cache: "no-cache"
                    });

                    if (!resposta.ok) {
                        throw new Error("Falha ao carregar o índice.");
                    }

                    indice = await resposta.json();
                }

                if (!validarIndice(indice)) {
                    throw new Error("Índice de similaridade inválido.");
                }

                indiceSimilaridade = indice;
                estadoIndice = "pronto";

                return true;
            } catch (erro) {
                indiceSimilaridade = null;
                estadoIndice = "indisponivel";

                return false;
            } finally {
                carregamentoIndice = null;
            }
        })();

        return carregamentoIndice;
    }

    function buscarNaBkTree(chave, distanciaMaxima) {
        if (
            !indiceSimilaridade ||
            typeof chave !== "string" ||
            !chave
        ) {
            return [];
        }

        const encontrados = [];
        const visitados = new Set();
        const pilha = [indiceSimilaridade.raiz];

        while (pilha.length) {
            const indiceNo = pilha.pop();

            if (
                !Number.isInteger(indiceNo) ||
                indiceNo < 0 ||
                indiceNo >= indiceSimilaridade.nos.length ||
                visitados.has(indiceNo)
            ) {
                continue;
            }

            visitados.add(indiceNo);

            const no = indiceSimilaridade.nos[indiceNo];

            const distancia = distanciaLevenshtein(
                chave,
                no.chave
            );

            if (
                distancia > 0 &&
                distancia <= distanciaMaxima
            ) {
                no.dominios.forEach(function (registro) {
                    if (
                        registro &&
                        typeof registro.dominio === "string"
                    ) {
                        encontrados.push({
                            dominio: registro.dominio.toLowerCase(),
                            rank: Number.isFinite(registro.rank)
                                ? registro.rank
                                : null,
                            distancia: distancia
                        });
                    }
                });
            }

            const minimo = distancia - distanciaMaxima;
            const maximo = distancia + distanciaMaxima;

            Object.entries(no.filhos).forEach(function (entrada) {
                const distanciaAresta = Number(entrada[0]);
                const filho = entrada[1];

                if (
                    distanciaAresta >= minimo &&
                    distanciaAresta <= maximo
                ) {
                    pilha.push(filho);
                }
            });
        }

        encontrados.sort(function (a, b) {
            if (a.distancia !== b.distancia) {
                return a.distancia - b.distancia;
            }

            if (a.rank === null) {
                return 1;
            }

            if (b.rank === null) {
                return -1;
            }

            return a.rank - b.rank;
        });

        return encontrados;
    }

    function separarDominio(dominio) {
        const partes = String(dominio)
            .toLowerCase()
            .replace(/\.$/, "")
            .split(".");

        if (partes.length < 2) {
            return null;
        }

        return {
            rotulo: partes[0],
            terminacao: partes.slice(1).join(".")
        };
    }

    function encontrarDominioSemelhante(dominioRegistravel) {
        if (
            !indiceSimilaridade ||
            typeof dominioRegistravel !== "string"
        ) {
            return null;
        }

        const dominioNormalizado = dominioRegistravel
            .toLowerCase()
            .replace(/\.$/, "");

        const dadosEntrada = separarDominio(dominioNormalizado);

        if (!dadosEntrada) {
            return null;
        }

        const chaveOriginal = normalizarRotulo(
            dadosEntrada.rotulo
        );

        const chaveVisual = normalizarSimilaridade(
            dadosEntrada.rotulo
        );

        if (
            chaveOriginal.length < TAMANHO_MINIMO_SIMILARIDADE ||
            chaveVisual.length < TAMANHO_MINIMO_SIMILARIDADE
        ) {
            return null;
        }

        const candidatos = buscarNaBkTree(
            chaveOriginal,
            DISTANCIA_MAXIMA_BKTREE
        );

        for (const candidato of candidatos) {
            const dadosCandidato = separarDominio(
                candidato.dominio
            );

            if (!dadosCandidato) {
                continue;
            }

            if (
                dadosCandidato.terminacao !== dadosEntrada.terminacao
            ) {
                continue;
            }

            const chaveCandidataOriginal = normalizarRotulo(
                dadosCandidato.rotulo
            );

            const chaveCandidataVisual = normalizarSimilaridade(
                dadosCandidato.rotulo
            );

            if (
                chaveCandidataOriginal === chaveOriginal
            ) {
                continue;
            }

            const distanciaVisual = distanciaLevenshtein(
                chaveVisual,
                chaveCandidataVisual
            );

            if (
                distanciaVisual > DISTANCIA_MAXIMA_SIMILARIDADE
            ) {
                continue;
            }

            const distanciaOriginal = distanciaLevenshtein(
                chaveOriginal,
                chaveCandidataOriginal
            );

            if (
                distanciaOriginal > DISTANCIA_MAXIMA_BKTREE
            ) {
                continue;
            }

            return {
                dominio: candidato.dominio,
                distancia: distanciaVisual,
                distanciaOriginal: distanciaOriginal,
                rank: candidato.rank
            };
        }

        return null;
    }

    function analisarSimilaridade(dominioRegistravel, sinais) {
        const semelhante = encontrarDominioSemelhante(
            dominioRegistravel
        );

        if (!semelhante) {
            return null;
        }

        const pontos = semelhante.distancia === 0 ? 3 : 3;

        adicionarSinal(sinais, {
            id: "similaridade_dominio",
            titulo: "Domínio semelhante a um domínio popular",
            pontos: pontos,
            explicacao:
                "O domínio informado apresenta uma diferença visual em relação a " +
                semelhante.dominio +
                ", encontrado na base de domínios populares utilizada pelo Rastro. " +
                "Isso pode indicar uma tentativa de imitação, mas não comprova fraude. " +
                "Confira cuidadosamente o endereço antes de continuar."
        });

        return semelhante;
    }

    function analisarProtocoloPerigoso() {
        return montarResultado([
            {
                id: "protocolo_estranho",
                titulo: "Não é um endereço de site comum",
                pontos: 6,
                explicacao:
                    "Esse tipo de endereço não utiliza HTTP ou HTTPS. " +
                    "Ele pode executar comandos ou acessar arquivos no dispositivo. " +
                    "Não utilize esse endereço."
            }
        ]);
    }

    function validarEntrada(bruto) {
        if (!bruto) {
            return "Cole um endereço para analisar.";
        }

        if (/\s/.test(bruto)) {
            return "Isso não parece um endereço só. Cole apenas o link, sem texto em volta.";
        }

        if (bruto.length > TAMANHO_MAXIMO_URL) {
            return "Esse endereço é grande demais para analisar aqui.";
        }

        if (/[\u0000-\u001f\u007f-\u009f]/.test(bruto)) {
            return "O endereço contém caracteres de controle inválidos.";
        }

        if (bruto.includes("\\")) {
            return "O endereço contém barras invertidas. Confira o link original antes de continuar.";
        }

        return null;
    }

    function validarProtocolo(bruto, temEsquema) {
        if (
            temEsquema &&
            !/^https?:\/\//i.test(bruto)
        ) {
            return "O Rastro só analisa endereços que começam com http ou https.";
        }

        return null;
    }

    function interpretarUrl(bruto, temEsquema) {
        try {
            return new URL(
                temEsquema ? bruto : "http://" + bruto
            );
        } catch (erro) {
            return null;
        }
    }

    function validarUrl(url) {
        if (!url) {
            return "Não consegui entender esse endereço. Confira se ele está completo e sem espaços.";
        }

        if (
            url.protocol !== "http:" &&
            url.protocol !== "https:"
        ) {
            return "O Rastro só analisa endereços HTTP e HTTPS.";
        }

        if (!url.hostname) {
            return "Não consegui identificar o domínio desse endereço.";
        }

        return null;
    }

    function ehEnderecoIp(host) {
        return {
            ipv4: /^\d{1,3}(\.\d{1,3}){3}$/.test(host),
            ipv6: host.charAt(0) === "["
        };
    }

    function analisarHomografo(hostBruto, sinais) {
        const alfabetos = analisarAlfabeto(hostBruto);

        if (!alfabetos.suspeito) {
            return;
        }

        const exemplos = alfabetos.trocas
            .slice(0, 3)
            .map(function (troca) {
                return (
                    "“" + troca.letra +
                    "” no lugar de “" +
                    troca.parece + "”"
                );
            })
            .join(", ");

        adicionarSinal(sinais, {
            id: "homografo",
            titulo: "Usa letras de outro alfabeto que parecem normais",
            pontos: 6,
            explicacao:
                "O endereço utiliza caracteres de outros alfabetos " +
                "que podem se parecer com letras comuns" +
                (exemplos ? " (" + exemplos + ")" : "") +
                ". O endereço visualmente parecido é: " +
                esqueleto(hostBruto) +
                "."
        });
    }

    function analisarPunycode(host, sinais) {
        const possuiPunycode = host
            .split(".")
            .some(function (rotulo) {
                return rotulo.indexOf("xn--") === 0;
            });

        if (!possuiPunycode) {
            return;
        }

        adicionarSinal(sinais, {
            id: "punycode",
            titulo: "Endereço internacionalizado com Punycode",
            pontos: 2,
            explicacao:
                "O domínio contém um rótulo iniciado por xn--, " +
                "formato utilizado para representar determinados caracteres " +
                "internacionais em nomes de domínio. Isso não significa " +
                "que seja malicioso, mas merece conferência."
        });
    }

    function analisarCredenciais(url, host, sinais) {
        if (!url.username && !url.password) {
            return;
        }

        adicionarSinal(sinais, {
            id: "arroba_na_url",
            titulo: "Utiliza credenciais antes do domínio",
            pontos: 6,
            explicacao:
                "O endereço contém informações antes do domínio real. " +
                "Em URLs, o conteúdo anterior ao @ pode ser interpretado " +
                "como credencial e não como o site que será acessado. " +
                "O domínio identificado é " + host + "."
        });
    }

    function analisarEnderecoIp(ip, sinais) {
        if (!ip.ipv4 && !ip.ipv6) {
            return;
        }

        adicionarSinal(sinais, {
            id: "ip_no_lugar_de_nome",
            titulo: "Usa um endereço IP no lugar de um domínio",
            pontos: 4,
            explicacao:
                "O endereço utiliza números diretamente em vez de um nome " +
                "de domínio. Isso pode ser legítimo em ambientes técnicos, " +
                "mas é uma característica que merece atenção em links inesperados."
        });
    }

    function analisarEncurtador(host, sinais) {
        const hostSemWww = host.replace(/^www\./, "");

        if (!ENCURTADORES.includes(hostSemWww)) {
            return;
        }

        adicionarSinal(sinais, {
            id: "encurtador",
            titulo: "Link encurtado",
            pontos: 3,
            explicacao:
                "O endereço utiliza um serviço de encurtamento. " +
                "O destino final não pode ser identificado apenas pela URL curta. " +
                "Confirme a origem do link antes de acessá-lo."
        });
    }

    function analisarSubdominios(dadosDominio, sinais) {
        if (dadosDominio.quantidadeSubdominios < 2) {
            return;
        }

        adicionarSinal(sinais, {
            id: "muitos_subdominios",
            titulo: "Endereço com muitas partes",
            pontos: 2,
            explicacao:
                "O endereço possui várias partes antes do domínio registrável. " +
                "O domínio principal identificado é " +
                dadosDominio.principal +
                ". Nomes de empresas posicionados no início do endereço " +
                "não significam que o domínio pertença a elas."
        });
    }

    function analisarHifens(dominio, sinais) {
        const quantidade = (dominio.match(/-/g) || []).length;

        if (quantidade < 3) {
            return;
        }

        adicionarSinal(sinais, {
            id: "muitos_hifens",
            titulo: "Muitos hífens no domínio",
            pontos: 2,
            explicacao:
                "O domínio registrável possui vários hífens. " +
                "Essa característica pode aparecer em endereços legítimos, " +
                "mas também é utilizada em páginas que tentam imitar serviços conhecidos."
        });
    }

    function analisarTerminacao(host, sinais) {
        const rotulos = host.split(".");
        const terminacao = rotulos[rotulos.length - 1];

        if (!TLDS_COMUNS_EM_GOLPE.includes(terminacao)) {
            return;
        }

        adicionarSinal(sinais, {
            id: "terminacao_comum_em_golpe",
            titulo: "Terminação frequentemente encontrada em páginas suspeitas",
            pontos: 1,
            explicacao:
                "O domínio termina em ." +
                terminacao +
                ". Essa terminação aparece em alguns endereços fraudulentos, " +
                "mas também pode ser utilizada por sites legítimos. " +
                "É apenas um indicador fraco e não comprova fraude."
        });
    }

    function encontrarPalavrasSuspeitas(hostBruto, url) {
        const regexHost = new RegExp(
            PALAVRAS_DE_GOLPE.source,
            "g"
        );

        const regexCaminho = new RegExp(
            PALAVRAS_DE_GOLPE.source,
            "g"
        );

        const palavrasHost = semAcento(hostBruto)
            .match(regexHost) || [];

        const caminho = safeDecode(
            url.pathname + url.search
        ).toLowerCase();

        const palavrasCaminho = semAcento(caminho)
            .match(regexCaminho) || [];

        return {
            host: palavrasHost,
            caminho: palavrasCaminho
        };
    }

    function analisarPalavrasSuspeitas(hostBruto, url, sinais) {
        const encontradas = encontrarPalavrasSuspeitas(
            hostBruto,
            url
        );

        const palavras = Array.from(
            new Set(
                encontradas.host.concat(encontradas.caminho)
            )
        ).slice(0, 3);

        if (!palavras.length) {
            return;
        }

        adicionarSinal(sinais, {
            id: "palavras_de_golpe",
            titulo: "Palavras frequentemente utilizadas em páginas falsas",
            pontos: encontradas.host.length ? 2 : 1,
            explicacao:
                "O endereço contém termos como " +
                palavras.map(function (palavra) {
                    return "“" + palavra + "”";
                }).join(", ") +
                ". Esses termos aparecem em algumas abordagens fraudulentas, " +
                "mas também podem fazer parte de páginas legítimas."
        });
    }

    function analisarPorta(url, sinais) {
        if (!url.port) {
            return;
        }

        adicionarSinal(sinais, {
            id: "porta_incomum",
            titulo: "Porta incomum no endereço",
            pontos: 2,
            explicacao:
                "O endereço utiliza a porta " +
                url.port +
                ". Portas diferentes das convencionais podem ser utilizadas " +
                "em ambientes técnicos legítimos, mas merecem atenção em links inesperados."
        });
    }

    function analisarHttpExplicito(protocoloHttpExplicito, sinais) {
        if (!protocoloHttpExplicito) {
            return;
        }

        adicionarSinal(sinais, {
            id: "sem_https",
            titulo: "Endereço sem conexão HTTPS",
            pontos: 1,
            explicacao:
                "O endereço utiliza HTTP, sem a camada de proteção TLS normalmente " +
                "utilizada pelo HTTPS. Isso não comprova fraude, mas significa " +
                "que a conexão não possui a proteção oferecida pelo HTTPS."
        });
    }

    function analisarLink(texto) {
        const bruto = String(texto || "").trim();

        if (
            /^(javascript|data|vbscript|file):/i.test(bruto)
        ) {
            return analisarProtocoloPerigoso();
        }

        const erroEntrada = validarEntrada(bruto);

        if (erroEntrada) {
            return vazio(erroEntrada);
        }

        const temEsquema = /^[a-z][a-z0-9+.-]*:\/\//i.test(bruto);
        const protocoloHttpExplicito = /^http:\/\//i.test(bruto);

        const erroProtocolo = validarProtocolo(
            bruto,
            temEsquema
        );

        if (erroProtocolo) {
            return vazio(erroProtocolo);
        }

        const url = interpretarUrl(bruto, temEsquema);
        const erroUrl = validarUrl(url);

        if (erroUrl) {
            return vazio(erroUrl);
        }

        const host = url.hostname
            .toLowerCase()
            .replace(/\.$/, "");

        const hostBruto = extrairHostBruto(bruto);
        const ip = ehEnderecoIp(host);

        if (
            !ip.ipv4 &&
            !ip.ipv6 &&
            host.indexOf(".") === -1
        ) {
            return vazio(
                "Isso não parece um endereço de site. Faltou algo como .com ou .com.br?"
            );
        }

        const dadosDominio = (!ip.ipv4 && !ip.ipv6)
            ? obterDadosDominio(host)
            : {
                principal: host,
                subdominio: "",
                quantidadeSubdominios: 0
            };

        const sinais = [];

        analisarHomografo(hostBruto, sinais);
        analisarPunycode(host, sinais);
        analisarCredenciais(url, host, sinais);
        analisarEnderecoIp(ip, sinais);
        analisarEncurtador(host, sinais);

        if (!ip.ipv4 && !ip.ipv6) {
            analisarSubdominios(dadosDominio, sinais);
            analisarHifens(dadosDominio.principal, sinais);
            analisarTerminacao(host, sinais);
            analisarSimilaridade(dadosDominio.principal, sinais);
        }

        analisarPalavrasSuspeitas(hostBruto, url, sinais);
        analisarPorta(url, sinais);
        analisarHttpExplicito(protocoloHttpExplicito, sinais);

        return montarResultado(sinais, host);
    }

    const raiz = typeof window !== "undefined"
        ? window
        : globalThis;

    raiz.analisarLink = analisarLink;
    raiz.carregarIndiceSimilaridade = carregarIndiceSimilaridade;

    raiz.estadoIndiceSimilaridade = function () {
        return estadoIndice;
    };

    if (
        typeof module !== "undefined" &&
        module.exports
    ) {
        module.exports = {
            analisarLink: analisarLink,
            distanciaLevenshtein: distanciaLevenshtein,
            buscarNaBkTree: buscarNaBkTree,
            encontrarDominioSemelhante: encontrarDominioSemelhante,
            carregarIndiceSimilaridade: carregarIndiceSimilaridade
        };
    }

    carregarIndiceSimilaridade();
})();
