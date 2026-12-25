
(function () {
    "use strict";

    var ABAS = ["mensagem", "link"];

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

    iniciarAbas();
    iniciarFormulario("mensagem", analisarMensagemUI);
    iniciarFormulario("link", analisarLinkUI);
})();
