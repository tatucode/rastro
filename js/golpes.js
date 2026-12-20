(function () {
    "use strict";

    var dialogo = document.getElementById("historia-aberta");
    var conteudo = document.getElementById("historia-conteudo");
    var botaoFechar = document.getElementById("fechar-historia");
    var cartaoAberto = null;

    function esvaziar(no) {
        while (no.firstChild) no.removeChild(no.firstChild);
    }

    function abrir(cartao) {
        var modelo = document.getElementById("conteudo-" + cartao.getAttribute("data-historia"));
        if (!modelo) return;

        esvaziar(conteudo);
        conteudo.appendChild(modelo.content.cloneNode(true));

        var titulo = conteudo.querySelector("h2");
        if (titulo) dialogo.setAttribute("aria-label", titulo.textContent);

        cartaoAberto = cartao;
        document.documentElement.style.overflow = "hidden";

        if (typeof dialogo.showModal === "function") {
            dialogo.showModal();
        } else {
            dialogo.setAttribute("open", "");
        }
        dialogo.scrollTop = 0;
    }

    function fechar() {
        if (typeof dialogo.close === "function") {
            dialogo.close();
        } else {
            dialogo.removeAttribute("open");
            aoFechar();
        }
    }

    function aoFechar() {
        document.documentElement.style.overflow = "";
        if (cartaoAberto) cartaoAberto.focus();
    }

    Array.prototype.forEach.call(document.querySelectorAll(".historia-cartao"), function (cartao) {
        cartao.addEventListener("click", function () { abrir(cartao); });
    });

    botaoFechar.addEventListener("click", fechar);
    dialogo.addEventListener("close", aoFechar);

    dialogo.addEventListener("click", function (ev) {
        if (ev.target === dialogo) fechar();
    });
})();