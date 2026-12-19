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
            texto: "O MED é o Mecanismo Especial de Devolução do Pix. O pedido pode ser feito em até 80 dias depois do Pix, mas quanto antes melhor, porque o bloqueio só alcança o dinheiro que ainda não foi movimentado. Não é devolução garantida. Depois do pedido, o banco tem cerca de uma semana pra analisar o caso."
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
            texto: "Prints da conversa, número ou perfil do golpista, comprovantes, links, datas e horários, e o nome de quem te atendeu, se for o caso. Não poste os prints nas redes antes de registrar o boletim de ocorrência."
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
            links: [{ texto: "Abrir o Registrato", url: "https://registrato.bcb.gov.br/" }]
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
            titulo: "Denuncie o perfil ou o número",
            texto: "No WhatsApp, no Instagram ou onde o golpista falou com você, use a opção de denunciar. Isso ajuda a derrubar a conta antes que ele ache outra vítima."
        }
    ];

    var estado = { situacoes: {}, feitos: {} };

    function lerSalvo() {
        try {
            var salvo = JSON.parse(localStorage.getItem(CHAVE));
            if (salvo && typeof salvo === "object") {
                if (salvo.situacoes && typeof salvo.situacoes === "object") estado.situacoes = salvo.situacoes;
                if (salvo.feitos && typeof salvo.feitos === "object") estado.feitos = salvo.feitos;
            }
        } catch (e) {}
    }

    function guardar() {
        try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (e) {}
    }

    function criar(tag, classe, texto) {
        var e = document.createElement(tag);
        if (classe) e.className = classe;
        if (texto !== undefined) e.textContent = texto;
        return e;
    }

    function esvaziar(no) {
        while (no.firstChild) no.removeChild(no.firstChild);
    }

    function aparece(passo) {
        if (passo.para.length === 0) return true;
        return passo.para.some(function (s) { return estado.situacoes[s]; });
    }

    function algumaSituacao() {
        return Object.keys(estado.situacoes).some(function (k) { return estado.situacoes[k]; });
    }

    function atualizarProgresso() {
        var visiveis = PASSOS.filter(aparece);
        var feitos = visiveis.filter(function (p) { return estado.feitos[p.id]; }).length;
        var alvo = document.getElementById("progresso");
        if (feitos === visiveis.length) {
            alvo.textContent = "Todos os passos marcados. Se aparecer algo novo, volte aqui.";
        } else {
            alvo.textContent = feitos + " de " + visiveis.length + " passos marcados.";
        }
    }

    function desenharPasso(passo) {
        var marcado = !!estado.feitos[passo.id];
        var item = criar("li", "passo" + (marcado ? " passo-feito" : ""));

        var caixa = document.createElement("input");
        caixa.type = "checkbox";
        caixa.id = "passo-" + passo.id;
        caixa.checked = marcado;
        caixa.addEventListener("change", function () {
            estado.feitos[passo.id] = caixa.checked;
            item.className = "passo" + (caixa.checked ? " passo-feito" : "");
            guardar();
            atualizarProgresso();
        });

        var rotulo = document.createElement("label");
        rotulo.setAttribute("for", caixa.id);
        rotulo.appendChild(criar("span", "passo-titulo", passo.titulo));
        rotulo.appendChild(criar("span", "passo-texto", passo.texto));

        item.appendChild(caixa);
        item.appendChild(rotulo);

        if (passo.links) {
            var links = criar("p", "passo-links");
            passo.links.forEach(function (l) {
                var a = criar("a", "", l.texto);
                a.href = l.url;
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
        esvaziar(area);

        if (!algumaSituacao()) {
            area.appendChild(criar("p", "dica", "Marque acima o que aconteceu pra ver os passos certos pro seu caso. Enquanto isso, estes servem pra qualquer golpe."));
        }

        BLOCOS.forEach(function (bloco) {
            var passos = PASSOS.filter(function (p) { return p.bloco === bloco.id && aparece(p); });
            if (!passos.length) return;

            var secao = criar("section", "bloco-passos");
            secao.appendChild(criar("h2", "bloco-titulo", bloco.titulo));

            var lista = criar("ul", "lista-passos");
            passos.forEach(function (p) { lista.appendChild(desenharPasso(p)); });
            secao.appendChild(lista);

            area.appendChild(secao);
        });

        atualizarProgresso();
    }

    function iniciar() {
        lerSalvo();

        ["dinheiro", "dados", "link"].forEach(function (nome) {
            var caixa = document.getElementById("situacao-" + nome);
            caixa.checked = !!estado.situacoes[nome];
            caixa.addEventListener("change", function () {
                estado.situacoes[nome] = caixa.checked;
                guardar();
                desenhar();
            });
        });

        document.getElementById("recomecar").addEventListener("click", function () {
            estado = { situacoes: {}, feitos: {} };
            guardar();
            ["dinheiro", "dados", "link"].forEach(function (nome) {
                document.getElementById("situacao-" + nome).checked = false;
            });
            desenhar();
        });

        desenhar();
    }

    iniciar();
})();