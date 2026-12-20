
(function () {
    "use strict";

    var CHAVE = "rastro-checklist";

    var BLOCOS = [
        { id: "agora", titulo: "Agora, nos primeiros minutos" },
        { id: "hoje", titulo: "Ainda hoje" },
        { id: "depois", titulo: "Nos próximos dias" }
    ];

    var PASSOS = [
        {
            id: "parar-contato", bloco: "agora", para: [],
            titulo: "Pare de falar com o golpista",
            texto: "Se ele insistir, pedir mais dinheiro ou ameaçar, corte o contato e não responda mais. Antes de bloquear ou apagar a conversa, tire os prints."
        },
        {
            id: "ligar-banco", bloco: "agora", para: ["dinheiro"],
            titulo: "Ligue pro seu banco agora",
            texto: "Use o número que está no app ou no cartão, nunca o que o golpista passou. Conte que foi golpe e peça o bloqueio do que ainda der pra bloquear."
        },
        {
            id: "pedir-med", bloco: "agora", para: ["dinheiro"],
            titulo: "Se foi Pix, peça pra abrir o MED",
            texto: "O MED é o Mecanismo Especial de Devolução do Pix. O pedido pode ser feito em até 80 dias depois do Pix, mas quanto antes melhor. O MED permite que as instituições financeiras tentem bloquear valores disponíveis nas contas envolvidas na fraude. A recuperação pode ser total, parcial ou não acontecer, dependendo da análise e dos recursos disponíveis."
        },
        {
            id: "trocar-senhas", bloco: "agora", para: ["dados"],
            titulo: "Troque as senhas que você passou",
            texto: "Comece pelo e-mail e pelo banco. Se você usa a mesma senha em outros lugares, troque lá também."
        },
        {
            id: "desfazer-instalacao", bloco: "agora", para: ["link"],
            titulo: "Se instalou algo, desinstale e desconecte",
            texto: "Se você instalou um aplicativo ou programa que o golpista mandou, desinstale. Se deu acesso remoto ao celular ou ao computador, desligue a internet do aparelho e peça ajuda de um técnico antes de usar o banco nele."
        },
        {
            id: "guardar-provas", bloco: "hoje", para: [],
            titulo: "Guarde as provas",
            texto: "Guarde prints da conversa, números, perfis, comprovantes, links, datas e horários. Evite publicar dados pessoais ou evidências nas redes sociais. Preserve os arquivos para apresentá-los ao banco e às autoridades."
        },
        {
            id: "registrar-bo", bloco: "hoje", para: [],
            titulo: "Registre o boletim de ocorrência",
            texto: "Dá pra fazer online, pela delegacia virtual da Polícia Civil do seu estado, ou numa delegacia. Cada estado tem o seu sistema e alguns pedem conta gov.br. Leve as provas."
        },
        {
            id: "enviar-bo-banco", bloco: "hoje", para: ["dinheiro"],
            titulo: "Mande o boletim e as provas pro banco",
            texto: "O banco costuma pedir esses documentos pra analisar o caso, principalmente no pedido do MED."
        },
        {
            id: "duas-etapas", bloco: "hoje", para: ["dados"],
            titulo: "Ative a verificação em duas etapas",
            texto: "No e-mail, no banco e nas redes sociais. Aproveite e encerre as sessões abertas em outros aparelhos, e recuse qualquer notificação de aprovação de login que você não pediu."
        },
        {
            id: "registrato", bloco: "hoje", para: ["dinheiro"],
            titulo: "Confira seus registros financeiros no Banco Central",
            texto: "Pelo sistema Registrato, pra ver se tem alguma coisa em seu nome que você não reconhece.",
            links: [
                {
                    texto: "Abrir o Registrato",
                    url: "https://registrato.bcb.gov.br/"
                }
            ]
        },
        {
            id: "avisar-banco-dados", bloco: "depois", para: ["dados"],
            titulo: "Avise o banco que seus dados foram expostos",
            texto: "Mesmo sem ver nada estranho, avisar ajuda o banco a ficar de olho em movimentações suspeitas."
        },
        {
            id: "desconfiar", bloco: "depois", para: ["dados"],
            titulo: "Desconfie dos próximos contatos",
            texto: "Depois que seus dados vazam, é esperado que as tentativas de golpe aumentem. Quem já sabe seu nome ou seu CPF pode usar isso pra parecer de confiança."
        },
        {
            id: "denunciar-perfil", bloco: "depois", para: [],
            titulo: "Denuncie o perfil ou número",
            texto: "Use a opção de denúncia da plataforma em que ocorreu a abordagem. Informe o motivo e, quando possível, preserve as evidências. A plataforma analisará o relato conforme suas próprias regras."
        }
    ];

    var estado = {
        situacoes: {},
        feitos: {}
    };

    function lerSalvo() {
        try {
            var salvo = JSON.parse(localStorage.getItem(CHAVE));

            if (salvo && typeof salvo === "object") {
                if (salvo.situacoes && typeof salvo.situacoes === "object") {
                    estado.situacoes = salvo.situacoes;
                }

                if (salvo.feitos && typeof salvo.feitos === "object") {
                    estado.feitos = salvo.feitos;
                }
            }
        } catch (e) {}
    }

    function guardar() {
        try {
            localStorage.setItem(CHAVE, JSON.stringify(estado));
        } catch (e) {}
    }

    function criar(tag, classe, texto) {
        var elemento = document.createElement(tag);

        if (classe) elemento.className = classe;
        if (texto !== undefined) elemento.textContent = texto;

        return elemento;
    }

    function esvaziar(no) {
        while (no.firstChild) {
            no.removeChild(no.firstChild);
        }
    }

    function aparece(passo) {
        if (passo.para.length === 0) return true;

        return passo.para.some(function (situacao) {
            return estado.situacoes[situacao];
        });
    }

    function algumaSituacao() {
        return Object.keys(estado.situacoes).some(function (chave) {
            return estado.situacoes[chave];
        });
    }

    function desenharPasso(passo) {
        var marcado = !!estado.feitos[passo.id];

        var item = criar(
            "li",
            "passo" + (marcado ? " passo-feito" : "")
        );

        var caixa = document.createElement("input");
        caixa.type = "checkbox";
        caixa.id = "passo-" + passo.id;
        caixa.checked = marcado;

        caixa.addEventListener("change", function () {
            estado.feitos[passo.id] = caixa.checked;

            item.className = "passo" +
                (caixa.checked ? " passo-feito" : "");

            guardar();
        });

        var rotulo = document.createElement("label");
        rotulo.setAttribute("for", caixa.id);

        rotulo.appendChild(
            criar("span", "passo-titulo", passo.titulo)
        );

        rotulo.appendChild(
            criar("span", "passo-texto", passo.texto)
        );

        item.appendChild(caixa);
        item.appendChild(rotulo);

        if (passo.links) {
            var links = criar("p", "passo-links");

            passo.links.forEach(function (link) {
                var a = criar("a", "", link.texto);

                a.href = link.url;
                a.target = "_blank";
                a.rel = "noopener noreferrer";

                links.appendChild(a);
            });

            item.appendChild(links);
        }

        return item;
    }

    function desenhar() {
        var area = document.getElementById("passos");

        if (!area) return;

        esvaziar(area);

        if (!algumaSituacao()) {
            area.appendChild(
                criar(
                    "p",
                    "dica",
                    "Marque acima o que aconteceu pra ver os passos certos pro seu caso. Enquanto isso, estes servem pra qualquer golpe."
                )
            );
        }

        BLOCOS.forEach(function (bloco) {
            var passos = PASSOS.filter(function (passo) {
                return passo.bloco === bloco.id && aparece(passo);
            });

            if (!passos.length) return;

            var secao = criar("section", "bloco-passos");

            secao.appendChild(
                criar("h2", "bloco-titulo", bloco.titulo)
            );

            var lista = criar("ul", "lista-passos");

            passos.forEach(function (passo) {
                lista.appendChild(desenharPasso(passo));
            });

            secao.appendChild(lista);
            area.appendChild(secao);
        });
    }

    function reiniciarChecklist() {
        estado = {
            situacoes: {},
            feitos: {}
        };

        try {
            localStorage.removeItem(CHAVE);
        } catch (e) {}

        ["dinheiro", "dados", "link"].forEach(function (nome) {
            var caixa = document.getElementById("situacao-" + nome);

            if (caixa) {
                caixa.checked = false;
            }
        });

        desenhar();
    }

    function iniciar() {
        lerSalvo();

        ["dinheiro", "dados", "link"].forEach(function (nome) {
            var caixa = document.getElementById("situacao-" + nome);

            if (!caixa) return;

            caixa.checked = !!estado.situacoes[nome];

            caixa.addEventListener("change", function () {
                estado.situacoes[nome] = caixa.checked;

                guardar();
                desenhar();
            });
        });

        var botaoReiniciar = document.getElementById("reiniciar-checklist");
        var modal = document.getElementById("modal-reiniciar");
        var cancelar = document.getElementById("cancelar-reinicio");
        var confirmar = document.getElementById("confirmar-reinicio");
        var fechar = document.getElementById("fechar-modal");

        if (
            botaoReiniciar &&
            modal &&
            cancelar &&
            confirmar &&
            fechar
        ) {
            botaoReiniciar.addEventListener("click", function () {
                modal.showModal();
            });

            cancelar.addEventListener("click", function () {
                modal.close();
                botaoReiniciar.focus();
            });

            fechar.addEventListener("click", function () {
                modal.close();
                botaoReiniciar.focus();
            });

            confirmar.addEventListener("click", function () {
                reiniciarChecklist();

                modal.close();
                botaoReiniciar.focus();
            });
        }

        desenhar();
    }

    iniciar();

})();
