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

    const PALAVRAS_COMUNS = [
        "correio"
    ];

    const MARCAS = [
        {
            nome: "Nubank",
            chaves: ["nubank"],
            oficiais: ["nubank.com.br"]
        },
        {
            nome: "Itaú",
            chaves: ["itau"],
            oficiais: ["itau.com.br"]
        },
        {
            nome: "Bradesco",
            chaves: ["bradesco"],
            oficiais: ["bradesco.com.br", "banco.bradesco"]
        },
        {
            nome: "Santander",
            chaves: ["santander"],
            oficiais: ["santander.com.br", "santander.com"]
        },
        {
            nome: "Banco do Brasil",
            chaves: ["bancodobrasil", "bb"],
            oficiais: ["bb.com.br", "bancodobrasil.com.br"]
        },
        {
            nome: "Caixa",
            chaves: ["caixaeconomica", "caixatem"],
            oficiais: ["caixa.gov.br"]
        },
        {
            nome: "Banco Inter",
            chaves: ["bancointer"],
            oficiais: ["bancointer.com.br", "inter.co"]
        },
        {
            nome: "PicPay",
            chaves: ["picpay"],
            oficiais: ["picpay.com"]
        },
        {
            nome: "Mercado Pago",
            chaves: ["mercadopago"],
            oficiais: ["mercadopago.com.br", "mercadopago.com"]
        },
        {
            nome: "Mercado Livre",
            chaves: ["mercadolivre", "mercadolibre"],
            oficiais: [
                "mercadolivre.com.br",
                "mercadolivre.com",
                "mercadolibre.com"
            ]
        },
        {
            nome: "Gov BR",
            chaves: ["govbr"],
            oficiais: ["gov.br"]
        },
        {
            nome: "Correios",
            chaves: ["correios"],
            oficiais: ["correios.com.br"]
        },
        {
            nome: "WhatsApp",
            chaves: ["whatsapp"],
            oficiais: ["whatsapp.com", "whatsapp.net", "wa.me"]
        },
        {
            nome: "Netflix",
            chaves: ["netflix"],
            oficiais: ["netflix.com"]
        },
        {
            nome: "Serasa",
            chaves: ["serasa"],
            oficiais: ["serasa.com.br", "serasaexperian.com.br"]
        },
        {
            nome: "Shopee",
            chaves: ["shopee"],
            oficiais: ["shopee.com.br", "shopee.com"]
        },
        {
            nome: "Google",
            chaves: ["google"],
            oficiais: [
                "google.com",
                "google.com.br",
                "googleapis.com"
            ]
        },
        {
            nome: "Apple",
            chaves: ["apple"],
            oficiais: ["apple.com", "apple.com.br"]
        },
        {
            nome: "Microsoft",
            chaves: ["microsoft"],
            oficiais: [
                "microsoft.com",
                "microsoft.com.br",
                "microsoftonline.com"
            ]
        },
        {
            nome: "Facebook",
            chaves: ["facebook"],
            oficiais: ["facebook.com"]
        },
        {
            nome: "Instagram",
            chaves: ["instagram"],
            oficiais: ["instagram.com"]
        },
        {
            nome: "Twitter",
            chaves: ["twitter"],
            oficiais: ["twitter.com"]
        },
        {
            nome: "Amazon",
            chaves: ["amazon"],
            oficiais: ["amazon.com", "amazon.com.br"]
        },
        {
            nome: "iFood",
            chaves: ["ifood"],
            oficiais: ["ifood.com.br"]
        },
        {
            nome: "Uber",
            chaves: ["uber"],
            oficiais: ["uber.com", "uber.com.br"]
        },
        {
            nome: "Vivo",
            chaves: ["vivo"],
            oficiais: ["vivo.com.br"]
        },
        {
            nome: "Claro",
            chaves: ["claro"],
            oficiais: ["claro.com.br"]
        },
        {
            nome: "TIM",
            chaves: ["tim"],
            oficiais: ["tim.com.br"]
        },
        {
            nome: "C6 Bank",
            chaves: ["c6bank"],
            oficiais: ["c6bank.com.br"]
        },
        {
            nome: "PagBank",
            chaves: ["pagbank"],
            oficiais: ["pagbank.com.br"]
        },
        {
            nome: "Banco PAN",
            chaves: ["bancopan"],
            oficiais: ["bancopan.com.br"]
        }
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

    function extrairHostBruto(texto) {
        let s = String(texto).trim();

        s = s.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "");

        const fim = s.search(/[\/?#]/);

        if (fim !== -1) {
            s = s.slice(0, fim);
        }

        const arroba = s.lastIndexOf("@");

        if (arroba !== -1) {
            s = s.slice(arroba + 1);
        }

        if (s.charAt(0) !== "[") {
            s = s.replace(/:\d*$/, "");
        }

        return s.toLowerCase().replace(/\.$/, "");
    }

    function esqueleto(host) {
        let saida = "";

        for (const c of semAcento(host)) {
            saida += CONFUSAVEIS[c] || c;
        }

        return saida;
    }

    function unicas(lista) {
        return lista.filter(function (item, i) {
            return lista.indexOf(item) === i;
        });
    }

    function safeDecode(texto) {
        try {
            return decodeURIComponent(texto);
        } catch (e) {
            return texto;
        }
    }


        function alfabetoDaLetra(c) {
        const n = c.codePointAt(0);

        if (
            (n >= 0x0041 && n <= 0x007a) ||
            (n >= 0x00c0 && n <= 0x024f)
        ) {
            return "latino";
        }

        if (n >= 0x0370 && n <= 0x03ff) {
            return "grego";
        }

        if (n >= 0x0400 && n <= 0x052f) {
            return "cirilico";
        }

        if (n >= 0x0530 && n <= 0x058f) {
            return "armenio";
        }

        if (n >= 0x1e00 && n <= 0x1eff) {
            return "latino";
        }

        return null;
    }

    function analisarAlfabetos(hostBruto) {
        let misturado = false;
        let naoLatinoNaoMapeado = false;

        const trocas = [];

        hostBruto.split(".").forEach(function (rotulo) {
            let latino = false;
            let naoLatino = false;

            for (const c of rotulo) {
                const alfabeto = alfabetoDaLetra(c);

                if (alfabeto === "latino") {
                    latino = true;
                } else if (alfabeto) {
                    naoLatino = true;

                    if (CONFUSAVEIS[c]) {
                        if (!trocas.some(function (t) {
                            return t.letra === c;
                        })) {
                            trocas.push({
                                letra: c,
                                parece: CONFUSAVEIS[c]
                            });
                        }
                    } else {
                        naoLatinoNaoMapeado = true;
                    }
                }
            }

            if (latino && naoLatino) {
                misturado = true;
            }
        });

        const temTrocaConfundivel = trocas.length > 0;

        return {
            suspeito: misturado || temTrocaConfundivel,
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

    function ehDominioOficial(host, oficiais) {
        return oficiais.some(function (dominio) {
            return host === dominio;
        });
    }

    function obterMarcaOficial(host, dominioRegistravel) {
        return MARCAS.find(function (marca) {
            return marca.oficiais.some(function (oficial) {
                return (
                    host === oficial ||
                    dominioRegistravel === oficial
                );
            });
        }) || null;
    }


    function contemMarcaComoRotulo(host, chaves) {
        const rotulos = esqueleto(host)
            .split(".")
            .filter(Boolean);

        return chaves.some(function (chaveOriginal) {
            const chave = normalizarRotulo(chaveOriginal);

            return rotulos.some(function (rotuloOriginal) {
                const rotulo = normalizarRotulo(rotuloOriginal);

                if (rotulo === chave) {
                    return true;
                }

                if (
                    chave.length >= 5 &&
                    rotulo.length > chave.length &&
                    rotulo.length <= chave.length + 15 &&
                    (
                        rotulo.startsWith(chave) ||
                        rotulo.endsWith(chave)
                    )
                ) {
                    return true;
                }

                const partes = rotuloOriginal
                    .split("-")
                    .filter(Boolean);

                for (let inicio = 0; inicio < partes.length; inicio++) {
                    let combinado = "";

                    for (
                        let fim = inicio;
                        fim < partes.length;
                        fim++
                    ) {
                        combinado += normalizarRotulo(partes[fim]);

                        if (combinado === chave) {
                            return true;
                        }

                        if (combinado.length >= chave.length) {
                            break;
                        }
                    }
                }

                return false;
            });
        });
    }

    function obterMarcaMencionada(host) {
        return MARCAS.find(function (marca) {
            return contemMarcaComoRotulo(host, marca.chaves);
        }) || null;
    }

    function obterSugestaoDominio(host) {
        const hostBase = host.replace(/^www\./, "");

        for (const marca of MARCAS) {
            for (const oficial of marca.oficiais) {
                if (!oficial.endsWith(".com.br")) {
                    continue;
                }

                const sugestao = oficial.slice(0, -3);

                if (marca.oficiais.includes(sugestao)) {
                    continue;
                }

                if (hostBase === sugestao) {
                    return {
                        marca: marca.nome,
                        dominio: oficial
                    };
                }
            }
        }

        return null;
    }


    function distanciaLevenshtein(a, b) {
        const matriz = [];

        for (let i = 0; i <= a.length; i++) {
            matriz[i] = [i];
        }

        for (let j = 1; j <= b.length; j++) {
            matriz[0][j] = j;
        }

        for (let i = 1; i <= a.length; i++) {
            for (let j = 1; j <= b.length; j++) {
                const custo =
                    a.charAt(i - 1) === b.charAt(j - 1)
                        ? 0
                        : 1;

                matriz[i][j] = Math.min(
                    matriz[i - 1][j] + 1,
                    matriz[i][j - 1] + 1,
                    matriz[i - 1][j - 1] + custo
                );

                if (
                    i > 1 &&
                    j > 1 &&
                    a.charAt(i - 1) === b.charAt(j - 2) &&
                    a.charAt(i - 2) === b.charAt(j - 1)
                ) {
                    matriz[i][j] = Math.min(
                        matriz[i][j],
                        matriz[i - 2][j - 2] + 1
                    );
                }
            }
        }

        return matriz[a.length][b.length];
    }

    function variantesDisfarcadas(parte) {
        const lista = [parte];

        const trocas = [
            parte
                .replace(/0/g, "o")
                .replace(/1/g, "l")
                .replace(/3/g, "e")
                .replace(/4/g, "a")
                .replace(/5/g, "s"),

            parte
                .replace(/0/g, "o")
                .replace(/1/g, "i")
                .replace(/3/g, "e")
                .replace(/4/g, "a")
                .replace(/5/g, "s"),

            parte.replace(/rn/g, "m")
        ];

        trocas.forEach(function (variante) {
            if (!lista.includes(variante)) {
                lista.push(variante);
            }
        });

        return lista;
    }

    function menorDistancia(parte, chave) {
        let menor = Infinity;
        let melhorVariante = parte;

        variantesDisfarcadas(parte).forEach(function (variante) {
            const distancia = distanciaLevenshtein(
                variante,
                chave
            );

            if (distancia < menor) {
                menor = distancia;
                melhorVariante = variante;
            }
        });

        return {
            distancia: menor,
            variante: melhorVariante
        };
    }

        function limiteDistancia(chave) {
        if (chave.length <= 4) return 1;
        return 2;
    }

    function obterPartePrincipalDominio(dominio) {
        if (!dominio) return "";

        return dominio.split(".")[0] || "";
    }

    function encontrarMarcaParecida(dominioRegistravel) {
        const parte = obterPartePrincipalDominio(
            dominioRegistravel
        );

        if (
            !parte ||
            parte.length < 2 ||
            /^\d+$/.test(parte) ||
            PALAVRAS_COMUNS.includes(parte)
        ) {
            return null;
        }

        let melhor = null;

        MARCAS.forEach(function (marca) {
            marca.chaves.forEach(function (chaveOriginal) {
                const chave = normalizarRotulo(chaveOriginal);

                if (
                    parte === chave ||
                    chave.length < 4 ||
                    Math.abs(parte.length - chave.length) > 2
                ) {
                    return;
                }

                const resultado = menorDistancia(parte, chave);
                const limite = limiteDistancia(chave);

                if (resultado.distancia > limite) {
                    return;
                }

                if (
                    !melhor ||
                    resultado.distancia < melhor.distancia
                ) {
                    melhor = {
                        marca: marca,
                        parte: parte,
                        chave: chave,
                        distancia: resultado.distancia
                    };
                }
            });
        });

        return melhor;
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
        if (
            sinais.some(function (existente) {
                return existente.id === sinal.id;
            })
        ) {
            return;
        }

        sinais.push(sinal);
    }

    function montarResultado(
        sinais,
        dominio,
        marcaOficial,
        sugestaoDominio
    ) {
        const pontos = sinais.reduce(function (total, sinal) {
            return total + sinal.pontos;
        }, 0);

        sinais.sort(function (a, b) {
            return b.pontos - a.pontos;
        });

        const nivel = nivelPorPontos(pontos);

        let resumo = RESUMOS_LINK[nivel];


        if (nivel === "baixo" && marcaOficial) {
            resumo =
                "O domínio registrável analisado está associado à marca " +
                marcaOficial.nome +
                " na nossa base de domínios conhecidos. " +
                "Não encontramos sinais conhecidos de imitação ou " +
                "outras características suspeitas nesta análise. " +
                "Isso não garante que a página ou seu conteúdo sejam seguros.";
        } else if (nivel === "baixo" && sugestaoDominio) {
            resumo =
                "O endereço informado parece ser uma variação do domínio " +
                "associado à marca " +
                sugestaoDominio.marca +
                ". O domínio conhecido na nossa base é " +
                sugestaoDominio.dominio +
                ". A sugestão não confirma que o endereço informado seja oficial. " +
                "Prefira acessar o serviço pelo endereço indicado ou pelo aplicativo oficial.";
        } else if (nivel === "baixo") {
            resumo =
                "Não encontramos sinais conhecidos de fraude neste endereço. " +
                "Não identificamos uma marca correspondente na nossa base de domínios conhecidos. " +
                "Isso não confirma a legitimidade do site. Confira o endereço antes de continuar.";
        }

        return {
            nivel: nivel,
            pontos: pontos,
            sinais: sinais,
            resumo: resumo,
            vazio: false,
            dominio: dominio || "",
            sugestao: sugestaoDominio || null
        };
    }


    function analisarLink(texto) {
        const bruto = String(texto || "").trim();

        if (!bruto) {
            return vazio("Cole um endereço para analisar.");
        }

        if (/\s/.test(bruto)) {
            return vazio(
                "Isso não parece um endereço só. Cole apenas o link, sem texto em volta."
            );
        }

        if (bruto.length > TAMANHO_MAXIMO_URL) {
            return vazio(
                "Esse endereço é grande demais para analisar aqui."
            );
        }

        if (/[\u0000-\u001f\u007f-\u009f]/.test(bruto)) {
            return vazio(
                "O endereço contém caracteres de controle inválidos."
            );
        }

        if (/^(javascript|data|vbscript|file):/i.test(bruto)) {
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

        const temEsquema = /^[a-z][a-z0-9+.-]*:\/\//i.test(bruto);
        const protocoloHttpExplicito = /^http:\/\//i.test(bruto);

        if (
            temEsquema &&
            !/^https?:\/\//i.test(bruto)
        ) {
            return vazio(
                "O Rastro só analisa endereços que começam com http ou https."
            );
        }

        if (bruto.includes("\\")) {
            return vazio(
                "O endereço contém barras invertidas. Confira o link original antes de continuar."
            );
        }

        let u;

        try {
            u = new URL(
                temEsquema ? bruto : "http://" + bruto
            );
        } catch (e) {
            return vazio(
                "Não consegui entender esse endereço. Confira se ele está completo e sem espaços."
            );
        }

        if (
            u.protocol !== "http:" &&
            u.protocol !== "https:"
        ) {
            return vazio(
                "O Rastro só analisa endereços HTTP e HTTPS."
            );
        }

        if (!u.hostname) {
            return vazio(
                "Não consegui identificar o domínio desse endereço."
            );
        }

        const host = u.hostname
            .toLowerCase()
            .replace(/\.$/, "");

        const hostBruto = extrairHostBruto(bruto);

        const ehIpv4 = /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
        const ehIpv6 = host.charAt(0) === "[";

        if (
            !ehIpv4 &&
            !ehIpv6 &&
            host.indexOf(".") === -1
        ) {
            return vazio(
                "Isso não parece um endereço de site. Faltou algo como .com ou .com.br?"
            );
        }

        const dadosDominio = (!ehIpv4 && !ehIpv6)
            ? obterDadosDominio(host)
            : {
                principal: host,
                subdominio: "",
                quantidadeSubdominios: 0
            };

        const sinais = [];

        const marcaOficial = obterMarcaOficial(
            host,
            dadosDominio.principal
        );

        const sugestaoDominio = marcaOficial
            ? null
            : obterSugestaoDominio(host);

        const alfabetos = analisarAlfabetos(hostBruto);

        const parecido = esqueleto(hostBruto);


        if (alfabetos.suspeito) {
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
                    parecido +
                    "."
            });
        }

        const temPunycode = host
            .split(".")
            .some(function (rotulo) {
                return rotulo.indexOf("xn--") === 0;
            });

        if (temPunycode) {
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

                if (u.username || u.password) {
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


        if (ehIpv4 || ehIpv6) {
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


        const hostSemWww = host.replace(/^www\./, "");

        if (ENCURTADORES.includes(hostSemWww)) {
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


        if (!ehIpv4 && !ehIpv6) {
            const marcaMencionada = obterMarcaMencionada(host);

            const marcaMencionadaOficial =
                marcaMencionada &&
                marcaMencionada.oficiais.some(function (oficial) {
                    return (
                        host === oficial ||
                        dadosDominio.principal === oficial
                    );
                });

            let marcaApontada = null;

            if (
                marcaMencionada &&
                !marcaMencionadaOficial
            ) {
                marcaApontada = marcaMencionada;

                adicionarSinal(sinais, {
                    id: "marca_em_dominio_errado",
                    titulo: "Usa o nome de uma empresa em outro domínio",
                    pontos: 6,
                    explicacao:
                        "O endereço contém uma referência à marca " +
                        marcaMencionada.nome +
                        ", mas o domínio registrável é " +
                        dadosDominio.principal +
                        ". O domínio conhecido na nossa base é " +
                        marcaMencionada.oficiais[0] +
                        ". A presença do nome da empresa não comprova que o site pertença a ela."
                });
            }

            if (
                !marcaOficial &&
                !marcaApontada &&
                !sugestaoDominio
            ) {
                const parecidoMarca = encontrarMarcaParecida(
                    dadosDominio.principal
                );

                if (parecidoMarca) {
                    adicionarSinal(sinais, {
                        id: "nome_parecido_com_marca",
                        titulo: "Nome parecido com o de uma empresa conhecida",
                        pontos: 5,
                        explicacao:
                            "A parte principal do domínio, “" +
                            parecidoMarca.parte +
                            "”, é parecida com “" +
                            parecidoMarca.chave +
                            "”, associado à marca " +
                            parecidoMarca.marca.nome +
                            ". A diferença identificada é de " +
                            parecidoMarca.distancia +
                            (
                                parecidoMarca.distancia === 1
                                    ? " operação"
                                    : " operações"
                            ) +
                            " de edição. O domínio conhecido na nossa base é " +
                            parecidoMarca.marca.oficiais[0] +
                            "."
                    });
                }
            }


            if (dadosDominio.quantidadeSubdominios >= 2) {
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


            const hifens = (
                dadosDominio.principal.match(/-/g) || []
            ).length;

            if (hifens >= 3) {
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


            const rotulos = host.split(".");
            const terminacao = rotulos[rotulos.length - 1];

            if (TLDS_COMUNS_EM_GOLPE.includes(terminacao)) {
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
        }


        const regexPalavrasHost = new RegExp(
            PALAVRAS_DE_GOLPE.source,
            "g"
        );

        const regexPalavrasCaminho = new RegExp(
            PALAVRAS_DE_GOLPE.source,
            "g"
        );

        const noHost = semAcento(hostBruto)
            .match(regexPalavrasHost) || [];

        const caminhoCompleto = safeDecode(
            u.pathname + u.search
        ).toLowerCase();

        const noCaminho = semAcento(caminhoCompleto)
            .match(regexPalavrasCaminho) || [];

        const achadas = unicas(
            noHost.concat(noCaminho)
        ).slice(0, 3);

        if (achadas.length) {
            adicionarSinal(sinais, {
                id: "palavras_de_golpe",
                titulo: "Palavras frequentemente utilizadas em páginas falsas",
                pontos: noHost.length ? 2 : 1,
                explicacao:
                    "O endereço contém termos como " +
                    achadas.map(function (palavra) {
                        return "“" + palavra + "”";
                    }).join(", ") +
                    ". Esses termos aparecem em algumas abordagens fraudulentas, " +
                    "mas também podem fazer parte de páginas legítimas."
            });
        }


        if (u.port) {
            adicionarSinal(sinais, {
                id: "porta_incomum",
                titulo: "Porta incomum no endereço",
                pontos: 2,
                explicacao:
                    "O endereço utiliza a porta " +
                    u.port +
                    ". Portas diferentes das convencionais podem ser utilizadas " +
                    "em ambientes técnicos legítimos, mas merecem atenção em links inesperados."
            });
        }


        if (protocoloHttpExplicito) {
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

        return montarResultado(
            sinais,
            host,
            marcaOficial,
            sugestaoDominio
        );
    }

    const raiz = typeof window !== "undefined"
        ? window
        : globalThis;

    raiz.analisarLink = analisarLink;

    if (
        typeof module !== "undefined" &&
        module.exports
    ) {
        module.exports = {
            analisarLink: analisarLink
        };
    }

})();