
const test = require("node:test");
const assert = require("node:assert/strict");

const { analisarLink } = require("../js/analisador-link.js");
const { analisarMensagem } = require("../js/analisador-mensagem.js");

// --------------------------------------------------
// UTILITÁRIOS
// --------------------------------------------------

function idsDosSinais(resultado) {
    return resultado.sinais.map(sinal => sinal.id);
}

function deveConterSinal(resultado, id) {
    assert.ok(
        idsDosSinais(resultado).includes(id),
        `Esperava encontrar o sinal "${id}". Encontrados: ${idsDosSinais(resultado).join(", ")}`
    );
}

function naoDeveConterSinal(resultado, id) {
    assert.ok(
        !idsDosSinais(resultado).includes(id),
        `O sinal "${id}" não deveria ter sido identificado.`
    );
}

// --------------------------------------------------
// ANALISADOR DE LINKS
// --------------------------------------------------

test("LINKS - entradas vazias e inválidas", async t => {
    const casos = [
        "",
        "   ",
        "endereco sem dominio",
        "https://",
        "https://site com espacos.com",
        "ftp://example.com",
        "javascript:alert(1)"
    ];

    for (const entrada of casos) {
        await t.test(`Entrada: ${entrada || "(vazia)"}`, () => {
            const resultado = analisarLink(entrada);

            assert.equal(typeof resultado.nivel, "string");
            assert.ok(Array.isArray(resultado.sinais));
            assert.equal(typeof resultado.pontos, "number");
        });
    }
});

test("LINKS - domínios comuns", () => {
    const casos = [
        "https://google.com",
        "https://www.wikipedia.org",
        "https://example.com",
        "https://nubank.com.br",
        "https://www.gov.br"
    ];

    for (const url of casos) {
        const resultado = analisarLink(url);

        assert.equal(resultado.vazio, false, url);
        assert.ok(Array.isArray(resultado.sinais), url);
    }
});

test("LINKS - encurtadores", () => {
    const resultado = analisarLink("https://bit.ly/abc123");

    deveConterSinal(resultado, "encurtador");
});

test("LINKS - endereço IP", () => {
    const resultado = analisarLink("http://192.0.2.10/login");

    deveConterSinal(resultado, "ip_no_lugar_de_nome");
    deveConterSinal(resultado, "sem_https");
});

test("LINKS - uso de arroba", () => {
    const resultado = analisarLink(
        "https://nubank.com.br@exemplo.com/login"
    );

    deveConterSinal(resultado, "arroba_na_url");
});

test("LINKS - domínio sem detecção baseada em lista de marcas", () => {
    const resultado = analisarLink(
        "https://nubank-seguranca.example"
    );

    naoDeveConterSinal(resultado, "marca_em_dominio_errado");
    deveConterSinal(resultado, "palavras_de_golpe");
});

test("LINKS - palavras suspeitas no endereço", () => {
    const resultado = analisarLink(
        "https://example.com/seguranca/atualizacao"
    );

    deveConterSinal(resultado, "palavras_de_golpe");
});

test("LINKS - porta incomum", () => {
    const resultado = analisarLink(
        "https://example.com:8080/login"
    );

    deveConterSinal(resultado, "porta_incomum");
});

test("LINKS - protocolo perigoso", () => {
    const resultado = analisarLink(
        "javascript:alert(1)"
    );

    deveConterSinal(resultado, "protocolo_estranho");
});

test("LINKS - URL excessivamente longa", () => {
    const resultado = analisarLink(
        "https://example.com/" + "a".repeat(2100)
    );

    assert.equal(resultado.vazio, true);
});

// --------------------------------------------------
// ANALISADOR DE MENSAGENS
// --------------------------------------------------

test("MENSAGENS - entradas vazias", () => {
    for (const entrada of ["", "   ", null, undefined]) {
        const resultado = analisarMensagem(entrada);

        assert.equal(resultado.vazio, true);
        assert.equal(resultado.pontos, 0);
        assert.equal(resultado.sinais.length, 0);
    }
});

test("MENSAGENS - pedido de senha", () => {
    const resultado = analisarMensagem(
        "Envie sua senha para validar sua conta."
    );

    deveConterSinal(resultado, "pede_codigo_senha");
});

test("MENSAGENS - pedido de token", () => {
    const resultado = analisarMensagem(
        "Informe o código recebido por SMS."
    );

    deveConterSinal(resultado, "pede_codigo_senha");
});

test("MENSAGENS - pedido de Pix", () => {
    const resultado = analisarMensagem(
        "Faça um Pix para liberar seu prêmio."
    );

    deveConterSinal(resultado, "pede_pix");
});

test("MENSAGENS - falso suporte", () => {
    const resultado = analisarMensagem(
        "Aqui é da central de segurança. Detectamos uma movimentação suspeita."
    );

    deveConterSinal(resultado, "falso_suporte");
});

test("MENSAGENS - instalação de acesso remoto", () => {
    const resultado = analisarMensagem(
        "Instale o AnyDesk para receber suporte."
    );

    deveConterSinal(resultado, "instala_app");
});

test("MENSAGENS - pedido de sigilo", () => {
    const resultado = analisarMensagem(
        "Não conte a ninguém e fique na linha."
    );

    deveConterSinal(resultado, "pede_sigilo");
});

test("MENSAGENS - urgência", () => {
    const resultado = analisarMensagem(
        "Último aviso! Você precisa resolver isso agora mesmo."
    );

    deveConterSinal(resultado, "urgencia");
});

test("MENSAGENS - ameaça de bloqueio", () => {
    const resultado = analisarMensagem(
        "Sua conta será bloqueada hoje."
    );

    deveConterSinal(resultado, "ameaca_bloqueio");
});

test("MENSAGENS - promessa de prêmio", () => {
    const resultado = analisarMensagem(
        "Você ganhou um prêmio!"
    );

    deveConterSinal(resultado, "promete_valor");
});

test("MENSAGENS - dados pessoais", () => {
    const resultado = analisarMensagem(
        "Seu CPF 123.456.789-00 foi encontrado."
    );

    deveConterSinal(resultado, "dados_pessoais");
});

test("MENSAGENS - link", () => {
    const resultado = analisarMensagem(
        "Acesse https://example.com para consultar."
    );

    deveConterSinal(resultado, "tem_link");
});

test("MENSAGENS - falso parente", () => {
    const resultado = analisarMensagem(
        "Oi, mudei de número. Salve meu novo WhatsApp."
    );

    deveConterSinal(resultado, "troca_numero");
});

// --------------------------------------------------
// NEGAÇÕES E CONTEXTOS
// --------------------------------------------------

test("NEGAÇÃO - não solicitar senha", () => {
    const resultado = analisarMensagem(
        "Nunca envie sua senha para ninguém."
    );

    naoDeveConterSinal(resultado, "pede_codigo_senha");
});

test("NEGAÇÃO - não informar código", () => {
    const resultado = analisarMensagem(
        "Não informe o código recebido por SMS."
    );

    naoDeveConterSinal(resultado, "pede_codigo_senha");
});

test("NEGAÇÃO - não fazer Pix", () => {
    const resultado = analisarMensagem(
        "Não faça Pix para liberar encomendas."
    );

    naoDeveConterSinal(resultado, "pede_pix");
});

test("NEGAÇÃO - negação não deve anular pedido posterior", () => {
    const resultado = analisarMensagem(
        "Não precisa enviar sua senha, apenas digite o token."
    );

    deveConterSinal(resultado, "pede_codigo_senha");
});

test("NEGAÇÃO - ação positiva após frase negativa", () => {
    const resultado = analisarMensagem(
        "Não envie sua senha. Envie o código agora."
    );

    deveConterSinal(resultado, "pede_codigo_senha");
});

// --------------------------------------------------
// CONSISTÊNCIA DA RESPOSTA
// --------------------------------------------------

test("CONSISTÊNCIA - estrutura do resultado de links", () => {
    const resultado = analisarLink("https://example.com");

    assert.equal(typeof resultado.pontos, "number");
    assert.equal(typeof resultado.nivel, "string");
    assert.equal(typeof resultado.resumo, "string");
    assert.ok(Array.isArray(resultado.sinais));
});

test("CONSISTÊNCIA - estrutura do resultado de mensagens", () => {
    const resultado = analisarMensagem(
        "Você ganhou um prêmio!"
    );

    assert.equal(typeof resultado.pontos, "number");
    assert.equal(typeof resultado.nivel, "string");
    assert.equal(typeof resultado.resumo, "string");
    assert.ok(Array.isArray(resultado.sinais));
});

test("CONSISTÊNCIA - pontuação corresponde aos sinais", () => {
    const resultado = analisarMensagem(
        "Você ganhou um prêmio! Acesse https://example.com"
    );

    const soma = resultado.sinais.reduce(
        (total, sinal) => total + sinal.pontos,
        0
    );

    assert.equal(resultado.pontos, soma);
});


test("LINKS - classificação verde", () => {
    const resultado = analisarLink("https://example.com");

    assert.equal(resultado.pontos, 0);
    assert.equal(resultado.nivel, "baixo");
});

test("LINKS - classificação amarela", () => {
    const resultado = analisarLink("https://example.top");

    assert.equal(resultado.pontos, 1);
    assert.equal(resultado.nivel, "cuidado");
});

test("LINKS - classificação laranja", () => {
    const resultado = analisarLink("https://bit.ly/abc123");

    assert.equal(resultado.pontos, 3);
    assert.equal(resultado.nivel, "suspeito");
});

test("LINKS - classificação vermelha", () => {
    const resultado = analisarLink("javascript:alert(1)");

    assert.equal(resultado.pontos, 6);
    assert.equal(resultado.nivel, "alto");
});

test("LINKS - classificação laranja no limite superior", () => {
    const resultado = analisarLink("http://192.0.2.10/login");

    assert.equal(resultado.pontos, 5);
    assert.equal(resultado.nivel, "suspeito");
});