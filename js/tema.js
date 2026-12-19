(function () {
    var CHAVE = "rastro-tema";

    function lerTemaSalvo() {
        try { return localStorage.getItem(CHAVE); } catch (e) { return null; }
    }

    function salvarTema(tema) {
        try { localStorage.setItem(CHAVE, tema); } catch (e) {}
    }

    function temaInicial() {
        var salvo = lerTemaSalvo();
        if (salvo === "light" || salvo === "dark") return salvo;
        var claro = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
        return claro ? "light" : "dark";
    }

    function aplicar(tema) {
    document.documentElement.setAttribute("data-theme", tema);
    var botao = document.getElementById("botao-tema");
    var texto = document.getElementById("texto-tema");
    if (texto) texto.textContent = tema === "light" ? "Claro" : "Escuro";
    if (botao) {
        botao.setAttribute(
            "aria-label",
            tema === "light" ? "Mudar para o tema escuro" : "Mudar para o tema claro"
        );
    }
}

    // Roda antes da página aparecer, para não piscar o tema errado
    aplicar(temaInicial());

    document.addEventListener("DOMContentLoaded", function () {
        aplicar(document.documentElement.getAttribute("data-theme"));
        var botao = document.getElementById("botao-tema");
        if (!botao) return;
        botao.addEventListener("click", function () {
            var atual = document.documentElement.getAttribute("data-theme");
            var novo = atual === "light" ? "dark" : "light";
            salvarTema(novo);
            aplicar(novo);
        });
    });
})();