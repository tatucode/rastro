
(function () {
    "use strict";

    const TLDTS = (typeof module !== "undefined" && module.exports)
        ? require("./vendor/tldts.umd.min.js")
        : (typeof window !== "undefined" ? window.tldts : null);

    if (!TLDTS || typeof TLDTS.getDomain !== "function" ||
        typeof TLDTS.getSubdomain !== "function") {
        throw new Error(
            "Rastro: biblioteca tldts não carregada ou incompatível. Verifique a ordem dos scripts."
        );
    }

    const LIMITE_MEDIO_LINK = 3;
    const LIMITE_ALTO_LINK = 6;

    const CONFUSAVEIS = {
        "\u0430": "a", "\u0435": "e", "\u043e": "o", "\u0440": "p", "\u0441": "c",
        "\u0445": "x", "\u0443": "y", "\u0456": "i", "\u0458": "j", "\u0455": "s",
        "\u04bb": "h", "\u0501": "d", "\u051b": "q", "\u051d": "w",
        "\u03bf": "o", "\u03b1": "a", "\u03bd": "v", "\u03c1": "p",
        "\u03b9": "i", "\u03ba": "k", "\u03c5": "u"
    };

    const ENCURTADORES = [
        "bit.ly", "tinyurl.com", "cutt.ly", "t.ly", "is.gd", "rb.gy",
        "ow.ly", "shorturl.at", "tiny.cc", "rebrand.ly", "buff.ly"
    ];

    const TLDS_COMUNS_EM_GOLPE = [
        "top", "xyz", "click", "icu", "buzz", "site", "online", "link", "cfd", "sbs"
    ];

    const PALAVRAS_COMUNS = ["correio"];

    const MARCAS = [
        { nome: "Nubank", chaves: ["nubank"], oficiais: ["nubank.com.br"] },
        { nome: "Itaú", chaves: ["itau"], oficiais: ["itau.com.br"] },
        { nome: "Bradesco", chaves: ["bradesco"], oficiais: ["bradesco.com.br", "banco.bradesco"] },
        { nome: "Santander", chaves: ["santander"], oficiais: ["santander.com.br", "santander.com"] },
        { nome: "Banco do Brasil", chaves: ["bancodobrasil"], oficiais: ["bb.com.br", "bancodobrasil.com.br"] },
        { nome: "Caixa", chaves: ["caixaeconomica", "caixatem"], oficiais: ["caixa.gov.br"] },
        { nome: "Banco Inter", chaves: ["bancointer"], oficiais: ["bancointer.com.br", "inter.co"] },
        { nome: "PicPay", chaves: ["picpay"], oficiais: ["picpay.com"] },
        { nome: "Mercado Pago", chaves: ["mercadopago"], oficiais: ["mercadopago.com.br", "mercadopago.com"] },
        { nome: "Mercado Livre", chaves: ["mercadolivre", "mercadolibre"], oficiais: ["mercadolivre.com.br", "mercadolivre.com", "mercadolibre.com"] },
        { nome: "Gov BR", chaves: ["govbr"], oficiais: ["gov.br"] },
        { nome: "Correios", chaves: ["correios"], oficiais: ["correios.com.br"] },
        { nome: "WhatsApp", chaves: ["whatsapp"], oficiais: ["whatsapp.com", "whatsapp.net", "wa.me"] },
        { nome: "Netflix", chaves: ["netflix"], oficiais: ["netflix.com"] },
        { nome: "Serasa", chaves: ["serasa"], oficiais: ["serasa.com.br", "serasaexperian.com.br"] },
        { nome: "Shopee", chaves: ["shopee"], oficiais: ["shopee.com.br", "shopee.com"] },
        { nome: "Google", chaves: ["google"], oficiais: ["google.com", "google.com.br", "googleapis.com"] },
        { nome: "Apple", chaves: ["apple"], oficiais: ["apple.com", "apple.com.br"] },
        { nome: "Microsoft", chaves: ["microsoft"], oficiais: ["microsoft.com", "microsoft.com.br", "microsoftonline.com"] },
        { nome: "Facebook", chaves: ["facebook"], oficiais: ["facebook.com"] },
        { nome: "Instagram", chaves: ["instagram"], oficiais: ["instagram.com"] },
        { nome: "Twitter", chaves: ["twitter"], oficiais: ["twitter.com"] },
        { nome: "Amazon", chaves: ["amazon"], oficiais: ["amazon.com", "amazon.com.br"] },
        { nome: "iFood", chaves: ["ifood"], oficiais: ["ifood.com.br"] },
        { nome: "Uber", chaves: ["uber"], oficiais: ["uber.com", "uber.com.br"] },
        { nome: "Vivo", chaves: ["vivo"], oficiais: ["vivo.com.br"] },
        { nome: "Claro", chaves: ["claro"], oficiais: ["claro.com.br"] },
        { nome: "TIM", chaves: ["tim"], oficiais: ["tim.com.br"] },
        { nome: "C6 Bank", chaves: ["c6bank"], oficiais: ["c6bank.com.br"] },
        { nome: "PagBank", chaves: ["pagbank"], oficiais: ["pagbank.com.br"] },
        { nome: "Banco PAN", chaves: ["bancopan"], oficiais: ["bancopan.com.br"] }
    ];

    const PALAVRAS_DE_GOLPE =
        /(atualiz[a-z]*|cadastro|seguranca|verific[a-z]*|confirm[a-z]*|regulariz[a-z]*|desbloque[a-z]*|libera[a-z]*|resgat[a-z]*|premio|promocao|suporte|urgente)/g;

    const RESUMOS_LINK = {
        alto: "Esse endereço tem sinais fortes de golpe. Não abra. Se precisar entrar no serviço, digite o endereço oficial direto no navegador ou use o app.",
        medio: "Tem coisa estranha nesse link. Não clique por enquanto e confirme o endereço oficial por outro caminho, como o app ou o número que está no cartão.",
        baixo: "Não encontramos sinais conhecidos de fraude neste endereço. Isso não garante que o site seja seguro. Confira se o domínio corresponde ao serviço que você pretende acessar."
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
        return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    function extrairHostBruto(texto) {
        let s = texto.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "");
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

        return s.toLowerCase();
    }

    function esqueleto(host) {
        let saida = "";

        for (const c of semAcento(host)) {
            saida += CONFUSAVEIS[c] || c;
        }

        return saida;
    }

    function alfabetoDaLetra(c) {
        const n = c.charCodeAt(0);

        if (n >= 97 && n <= 122) return "latino";
        if (n >= 0xc0 && n <= 0x24f) return "latino";
        if (n >= 0x370 && n <= 0x3ff) return "grego";
        if (n >= 0x400 && n <= 0x52f) return "cirilico";
        if (n >= 0x530 && n <= 0x58f) return "armenio";

        return null;
    }

    function analisarAlfabetos(hostBruto) {
        let misturado = false;
        let todasParecidas = false;
        const trocas = [];

        hostBruto.split(".").forEach(function (rotulo) {
            let latino = false;
            let naoLatino = false;
            let naoLatinoTodoParecido = true;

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
                        naoLatinoTodoParecido = false;
                    }
                }
            }

            if (latino && naoLatino) {
                misturado = true;
            }

            if (!latino && naoLatino && naoLatinoTodoParecido) {
                todasParecidas = true;
            }
        });

        return {
            suspeito: misturado || todasParecidas,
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
        return oficiais.some(function (d) {
            return host === d || host.endsWith("." + d);
        });
    }

    function obterMarcaOficial(host) {
        return MARCAS.find(function (marca) {
            return ehDominioOficial(host, marca.oficiais);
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

    function contemMarcaComoRotulo(host, chaves) {
        const rotulos = esqueleto(host).split(".").filter(Boolean);

        return chaves.some(function (chave) {
            const chaveNormalizada = esqueleto(chave).replace(/[^a-z0-9]/g, "");

            return rotulos.some(function (rotulo) {
                const partes = rotulo.split("-").filter(Boolean);

                for (let inicio = 0; inicio < partes.length; inicio++) {
                    let combinado = "";

                    for (let fim = inicio; fim < partes.length; fim++) {
                        combinado += partes[fim];

                        if (combinado === chaveNormalizada) {
                            return true;
                        }

                        if (combinado.length >= chaveNormalizada.length) {
                            break;
                        }
                    }
                }

                return false;
            });
        });
    }

    function distanciaLevenshtein(a, b) {
        const d = [];

        for (let i = 0; i <= a.length; i++) {
            d[i] = [i];
        }

        for (let j = 1; j <= b.length; j++) {
            d[0][j] = j;
        }

        for (let i = 1; i <= a.length; i++) {
            for (let j = 1; j <= b.length; j++) {
                const custo =
                    a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;

                d[i][j] = Math.min(
                    d[i - 1][j] + 1,
                    d[i][j - 1] + 1,
                    d[i - 1][j - 1] + custo
                );

                if (
                    i > 1 &&
                    j > 1 &&
                    a.charAt(i - 1) === b.charAt(j - 2) &&
                    a.charAt(i - 2) === b.charAt(j - 1)
                ) {
                    d[i][j] = Math.min(
                        d[i][j],
                        d[i - 2][j - 2] + 1
                    );
                }
            }
        }

        return d[a.length][b.length];
    }

    function variantesDisfarcadas(parte) {
        const lista = [parte];

        const trocas = [
            parte.replace(/0/g, "o").replace(/1/g, "l").replace(/3/g, "e").replace(/4/g, "a").replace(/5/g, "s"),
            parte.replace(/0/g, "o").replace(/1/g, "i").replace(/3/g, "e").replace(/4/g, "a").replace(/5/g, "s"),
            parte.replace(/rn/g, "m")
        ];

        trocas.forEach(function (v) {
            if (lista.indexOf(v) === -1) {
                lista.push(v);
            }
        });

        return lista;
    }

    function menorDistancia(parte, chave) {
        let menor = Infinity;
        let melhorVariante = parte;

        variantesDisfarcadas(parte).forEach(function (v) {
            const d = distanciaLevenshtein(v, chave);

            if (d < menor) {
                menor = d;
                melhorVariante = v;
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

    function nivelPorPontos(pontos) {
        if (pontos >= LIMITE_ALTO_LINK) return "alto";
        if (pontos >= LIMITE_MEDIO_LINK) return "medio";

        return "baixo";
    }

    function montarResultado(sinais, dominio, marcaOficial, sugestaoDominio) {
        let pontos = 0;

        sinais.forEach(function (s) {
            pontos += s.pontos;
        });

        sinais.sort(function (a, b) {
            return b.pontos - a.pontos;
        });

        const nivel = nivelPorPontos(pontos);
        let resumo = RESUMOS_LINK[nivel];

        if (nivel === "baixo" && marcaOficial) {
            resumo =
                "O domínio analisado está associado à marca " +
                marcaOficial.nome +
                ", correspondendo a um endereço oficial da marca na nossa base de domínios conhecidos. " +
                "Durante a análise, não identificamos características suspeitas como imitação de marcas, " +
                "caracteres disfarçados ou estruturas frequentemente utilizadas em golpes. " +
                "Isso não garante que todo o conteúdo da página seja seguro: confira se a página e a " +
                "solicitação que ela apresenta fazem sentido.";

        } else if (nivel === "baixo" && sugestaoDominio) {
            resumo =
                "O endereço informado corresponde a uma variação do domínio associado à marca " +
                sugestaoDominio.marca +
                " na nossa base. A versão cadastrada como oficial é " +
                sugestaoDominio.dominio +
                ". Não identificamos sinais conhecidos de imitação de marcas, caracteres disfarçados " +
                "ou estruturas frequentemente utilizadas em golpes. " +
                "A sugestão não confirma que o endereço informado seja oficial. " +
                "Para acessar o serviço, prefira utilizar o domínio indicado ou o aplicativo oficial.";

        } else if (nivel === "baixo") {
            resumo =
                "Não encontramos sinais conhecidos de fraude neste endereço. " +
                "Entretanto, não identificamos uma marca correspondente na nossa base de domínios oficiais. " +
                "Isso não confirma a legitimidade do site. Confira se o endereço corresponde ao serviço " +
                "que você pretende acessar.";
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
            return vazio("Isso não parece um endereço só. Cole apenas o link, sem texto em volta.");
        }

        if (bruto.length > 2000) {
            return vazio("Esse endereço é grande demais para analisar aqui.");
        }

        if (/^(javascript|data|vbscript|file):/i.test(bruto)) {
            return montarResultado([{
                id: "protocolo_estranho",
                titulo: "Não é um endereço de site comum",
                pontos: 6,
                explicacao: "Esse tipo de link não leva para um site: ele roda um comando ou abre um arquivo no seu aparelho. Link de verdade começa com http ou https."
            }]);
        }

        const temEsquema = /^[a-z][a-z0-9+.-]*:\/\//i.test(bruto);

        if (temEsquema && !/^https?:\/\//i.test(bruto)) {
            return vazio("O Rastro só analisa endereços que começam com http ou https.");
        }

        let u;

        try {
            u = new URL(temEsquema ? bruto : "http://" + bruto);
        } catch (e) {
            return vazio("Não consegui entender esse endereço. Confira se ele está completo e sem espaços.");
        }

        const hostBruto = extrairHostBruto(bruto);
        const host = u.hostname;

        const ehIpv4 = /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
        const ehIpv6 = host.charAt(0) === "[";

        if (!ehIpv4 && !ehIpv6 && host.indexOf(".") === -1) {
            return vazio("Isso não parece um endereço de site. Faltou algo como .com ou .com.br?");
        }

        const dadosDominio = (!ehIpv4 && !ehIpv6)
            ? obterDadosDominio(host)
            : {
                principal: host,
                subdominio: "",
                quantidadeSubdominios: 0
            };

        const sinais = [];
        const marcaOficial = obterMarcaOficial(host);
        const sugestaoDominio = marcaOficial ? null : obterSugestaoDominio(host);
        const parecido = esqueleto(hostBruto);
        const alfabetos = analisarAlfabetos(hostBruto);

        if (alfabetos.suspeito) {
            const exemplos = alfabetos.trocas.slice(0, 3).map(function (t) {
                return "“" + t.letra + "” no lugar de “" + t.parece + "”";
            }).join(", ");

            sinais.push({
                id: "homografo",
                titulo: "Usa letras de outro alfabeto que parecem normais",
                pontos: 6,
                explicacao: "O endereço troca letras comuns por letras de outros alfabetos que parecem iguais" +
                    (exemplos ? " (" + exemplos + ")" : "") +
                    ". A olho nu parece o site de verdade, mas é outro. Ele se parece com: " + parecido + "."
            });
        }

        const temPunycode = host.split(".").some(function (r) {
            return r.indexOf("xn--") === 0;
        });

        if (temPunycode) {
            sinais.push({
                id: "punycode",
                titulo: "Endereço escrito com caracteres especiais",
                pontos: 2,
                explicacao: "O navegador converte letras especiais para um formato que começa com “xn--”. Na barra de endereço, ele pode aparecer com letras comuns. O endereço real é: " + host + "."
            });
        }

        if (u.username) {
            sinais.push({
                id: "arroba_na_url",
                titulo: "Tem um @ no meio do endereço",
                pontos: 6,
                explicacao: "O que vem antes do @ é ignorado pelo navegador. O golpista põe ali o nome de um site conhecido pra enganar, mas o endereço de verdade é o que vem depois: " + host + "."
            });
        }

        if (ehIpv4 || ehIpv6) {
            sinais.push({
                id: "ip_no_lugar_de_nome",
                titulo: "Usa números no lugar de um nome de site",
                pontos: 4,
                explicacao: "Site de empresa de verdade tem nome. Endereço feito só de números costuma ser de um servidor montado pra golpe."
            });
        }

        const hostSemWww = host.replace(/^www\./, "");

        if (ENCURTADORES.indexOf(hostSemWww) !== -1) {
            sinais.push({
                id: "encurtador",
                titulo: "Link encurtado",
                pontos: 3,
                explicacao: "Link encurtado esconde pra onde ele leva. Não dá pra saber se é golpe só olhando, então desconfie se veio de alguém que você não conhece."
            });
        }

        if (!ehIpv4 && !ehIpv6) {
            if (!sugestaoDominio) {
                const apontadas = [];

                MARCAS.some(function (marca) {
                    const citada = contemMarcaComoRotulo(hostBruto, marca.chaves);

                    if (citada && !ehDominioOficial(host, marca.oficiais)) {
                        apontadas.push(marca.nome);

                        sinais.push({
                            id: "marca_em_dominio_errado",
                            titulo: "Usa o nome de uma empresa em um site que não é dela",
                            pontos: 6,
                            explicacao: "O endereço lembra o " + marca.nome + ", mas o site é " + dadosDominio.principal + ". O endereço oficial termina em " + marca.oficiais[0] + "."
                        });

                        return true;
                    }

                    return false;
                });

                const partes = esqueleto(hostBruto)
                    .split(/[.-]/)
                    .slice(0, -1)
                    .filter(function (p) {
                        return p.length >= 2 &&
                            p !== "www" &&
                            !/^\d+$/.test(p) &&
                            PALAVRAS_COMUNS.indexOf(p) === -1;
                    });

                let achouParecido = false;

                if (!marcaOficial) {
                    MARCAS.forEach(function (marca) {
                        if (
                            achouParecido ||
                            apontadas.indexOf(marca.nome) !== -1 ||
                            ehDominioOficial(host, marca.oficiais)
                        ) {
                            return;
                        }

                        marca.chaves.forEach(function (chave) {
                            if (achouParecido || chave.length < 2) {
                                return;
                            }

                            const limite = limiteDistancia(chave);

                            partes.forEach(function (parte) {
                                if (achouParecido || parte === chave) {
                                    return;
                                }

                                if (Math.abs(parte.length - chave.length) > 1) {
                                    return;
                                }

                                const resultado = menorDistancia(parte, chave);

                                if (resultado.distancia > limite) {
                                    return;
                                }

                                achouParecido = true;

                                sinais.push({
                                    id: "nome_parecido_com_marca",
                                    titulo: "Nome quase igual ao de uma empresa",
                                    pontos: 5,
                                    explicacao: "“" + parte + "” é quase igual a “" + chave + "”, o nome do " + marca.nome + ", com " + resultado.distancia + (resultado.distancia === 1 ? " letra" : " letras") + " de diferença. Trocar, tirar ou inverter uma letra é um truque comum pra passar despercebido. O endereço oficial termina em " + marca.oficiais[0] + "."
                                });
                            });
                        });
                    });
                }
            }

            const rotulos = host.split(".");

            if (dadosDominio.quantidadeSubdominios >= 2) {
                sinais.push({
                    id: "muitos_subdominios",
                    titulo: "Endereço com muitas partes",
                    pontos: 2,
                    explicacao: "Golpistas empilham várias partes no começo do endereço pra o nome de uma empresa aparecer logo de cara. O que manda é a parte final: " + dadosDominio.principal + "."
                });
            }

            const hifens = (hostBruto.match(/-/g) || []).length;

            if (hifens >= 3) {
                sinais.push({
                    id: "muitos_hifens",
                    titulo: "Muitos hífens no endereço",
                    pontos: 2,
                    explicacao: "Endereços cheios de hífens, tipo banco-seguro-atualizar-app, são comuns em páginas falsas. Empresa grande costuma ter endereço curto."
                });
            }

            const terminacao = rotulos[rotulos.length - 1];

            if (TLDS_COMUNS_EM_GOLPE.indexOf(terminacao) !== -1) {
                sinais.push({
                    id: "terminacao_comum_em_golpe",
                    titulo: "Terminação barata e muito usada em golpes",
                    pontos: 1,
                    explicacao: "A terminação “." + terminacao + "” é barata e aparece muito em páginas falsas. Tem site legítimo com ela, então é só um sinal fraco."
                });
            }
        }

        const noHost = semAcento(hostBruto).match(PALAVRAS_DE_GOLPE) || [];

        const noCaminho = semAcento(
            safeDecode(u.pathname + u.search).toLowerCase()
        ).match(PALAVRAS_DE_GOLPE) || [];

        const achadas = unicas(noHost.concat(noCaminho)).slice(0, 3);

        if (achadas.length) {
            sinais.push({
                id: "palavras_de_golpe",
                titulo: "Palavras comuns em páginas falsas",
                pontos: noHost.length ? 2 : 1,
                explicacao: "O endereço tem palavras como " + achadas.map(function (p) {
                    return "“" + p + "”";
                }).join(", ") + ", que golpistas usam pra parecer algo oficial. Sozinhas não provam nada, mas somam."
            });
        }

        if (u.port) {
            sinais.push({
                id: "porta_incomum",
                titulo: "Porta incomum no endereço",
                pontos: 2,
                explicacao: "O endereço tem o número " + u.port + " depois do nome. Site de empresa grande quase nunca precisa disso."
            });
        }

        if (/^http:\/\//i.test(bruto)) {
            sinais.push({
                id: "sem_https",
                titulo: "Começa com http, sem o s",
                pontos: 1,
                explicacao: "Sem o s, o que você digita no site viaja sem proteção. Mas ter https também não garante que o site é de confiança."
            });
        }

        return montarResultado(sinais, host, marcaOficial, sugestaoDominio);
    }

    function safeDecode(texto) {
        try {
            return decodeURIComponent(texto);
        } catch (e) {
            return texto;
        }
    }

    function unicas(lista) {
        return lista.filter(function (item, i) {
            return lista.indexOf(item) === i;
        });
    }

    const raiz = typeof window !== "undefined" ? window : globalThis;
    raiz.analisarLink = analisarLink;

    if (typeof module !== "undefined" && module.exports) {
        module.exports = {
            analisarLink: analisarLink
        };
    }
})();