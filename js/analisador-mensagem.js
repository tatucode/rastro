
const LIMITE_MEDIO = 3;
const LIMITE_ALTO = 6;

const SINAIS_MENSAGEM = [
{
    id: "pede_codigo_senha",
    titulo: "Pede código, senha ou token",
    pontos: 4,
    explicacao:
    "Banco ou empresa de verdade nunca pede senha, token, CVV nem o código que chegou por SMS. Quem pede está tentando entrar na sua conta.",
    padroes: [
    /(codigo|senha|token|cvv|cvc|pin|chave de seguranca)[^.!?;\n]{0,40}(envie|enviar|informe|informar|passe|passar|mande|mandar|digite|fale|falar|confirme|confirmar|repasse)/,
    /(envie|enviar|informe|informar|passe|passar|mande|mandar|digite|fale|falar|confirme|confirmar|repasse)[^.!?;\n]{0,40}(codigo|senha|token|cvv|cvc|pin)/,
    ],
},
{
    id: "pede_pix",
    titulo: "Pede Pix, transferência ou pagamento de taxa",
    pontos: 3,
    explicacao:
    "Pedido de dinheiro por mensagem, principalmente com pressa ou para liberar algo, é um dos sinais mais comuns de golpe.",
    padroes: [
    /(faca|fazer|faz|realize|envie|enviar|mande|mandar|pague|pagar|deposite|depositar).{0,30}(pix|transferencia|deposito|taxa|boleto)/,
    /\b(chave pix|pix para|pix pra)\b/,
    ],
},
{
    id: "falso_suporte",
    titulo: "Diz ser do banco, suporte ou central de segurança",
    pontos: 3,
    explicacao:
    "O golpista se passa por alguém de confiança e fala de movimentação suspeita para você agir sem confirmar. Desligue e ligue você mesmo para o número oficial.",
    padroes: [
    /(central de seguranca|setor de fraudes?|departamento de fraudes?|equipe de seguranca|analista de seguranca|suporte (do|da|de) (banco|seguranca)|gerente (do|da) (banco|conta)|aqui (e|eh) (do|da) (banco|central))/,
    /(movimentacao|compra|acesso|transacao|tentativa).{0,30}(suspeit|nao reconhecid|indevid|estranh)/,
    /sua conta (foi|esta|estao) (invadid|hackead|comprometid|clonad|exposta)/,
    ],
},
{
    id: "dados_pessoais",
    titulo: "Usa seus dados pessoais ou cita vazamento",
    pontos: 3,
    explicacao:
    "Citar CPF, nome completo ou final de cartão é a isca clássica depois de um vazamento: o golpista usa um dado verdadeiro para parecer legítimo. Ele ter seus dados não prova que a mensagem é oficial.",
    padroes: [
    /cpf.{0,15}\d{3}\.?\d{3}\.?\d{3}-?\d{2}/,
    /(final|terminad[oa] em|ultimos digitos).{0,15}\d{4}/,
    /(seus dados|seu cpf|seu nome completo).{0,30}(vazaram|vazad|expost|comprometid|encontrad)/,
    /\bvazamento\b|\bvazaram\b/,
    ],
},
{
    id: "instala_app",
    titulo: "Pede para instalar aplicativo ou dar acesso remoto",
    pontos: 3,
    explicacao:
    "Programas de acesso remoto deixam o golpista ver e controlar o seu celular ou computador, inclusive o aplicativo do banco.",
    padroes: [
    /\b(anydesk|teamviewer|quicksupport|apk)\b/,
    /acesso remoto/,
    /(instale|baixe|instalar|baixar).{0,40}(aplicativo|app|programa)/,
    ],
},
{
    id: "pede_sigilo",
    titulo: "Pede sigilo ou que você não desligue",
    pontos: 3,
    explicacao:
    "Golpistas pedem segredo para você não conversar com ninguém que perceba o golpe, como familiares ou o próprio banco.",
    padroes: [
    /(nao (conte|avise|comente|fale|informe|ligue|procure)|nao desligue|fique na linha|sigilo|em segredo|confidencial)/,
    ],
},
{
    id: "urgencia",
    titulo: "Cria urgência",
    pontos: 2,
    explicacao:
    "A pressa serve para você não ter tempo de pensar nem de confirmar com outra pessoa.",
    padroes: [
    /\b(urgente|urgencia|imediatamente|agora mesmo|ultimas horas|ultimo aviso|ultima chance|hoje ainda|nao perca)\b/,
    /\b(em ate|dentro de|nas proximas) \d+ ?(hora|horas|minuto|minutos|h|min)\b/,
    /\bprazo\b.{0,20}\b(termina|acaba|expira|hoje)\b/,
    ],
},
{
    id: "ameaca_bloqueio",
    titulo: "Ameaça de bloqueio ou cancelamento",
    pontos: 2,
    explicacao:
    "Ameaçar bloquear conta, cartão ou cadastro gera medo e leva a pessoa a obedecer sem verificar.",
    padroes: [
    /(conta|cartao|cpf|chip|linha|cadastro|acesso).{0,40}(bloquead|bloqueio|suspens|cancelad|cancelamento|encerrad|irregular|pendencia)/,
    /(bloqueio|suspensao|cancelamento).{0,30}(conta|cartao|cpf|chip|linha|cadastro|acesso)/,
    ],
},
{
    id: "promete_valor",
    titulo: "Promete dinheiro, prêmio ou crédito",
    pontos: 2,
    explicacao:
    "Promessa de valor a receber, prêmio ou empréstimo aprovado atiça a cobiça. Quando a esmola é muita, o santo desconfia.",
    padroes: [
    /(valores? (a receber|esquecid|disponivel|liberad)|reembolso|restituicao|ressarcimento|premio|sorteado|sorteada|voce ganhou|heranca|indenizacao|credito (liberado|pre-aprovado|aprovado)|emprestimo (aprovado|liberado))/,
    ],
},
{
    id: "confirma_dados",
    titulo: "Pede para atualizar ou confirmar dados",
    pontos: 2,
    explicacao:
    "Pedidos de atualização de cadastro por mensagem costumam levar a páginas falsas que roubam seus dados.",
    padroes: [
    /(atualiz|confirm|valid|regulariz)[a-z]*.{0,25}(dados|cadastro|conta|cpf|senha|biometria)/,
    ],
},
{
    id: "troca_numero",
    titulo: "Diz que mudou de número ou perdeu o celular",
    pontos: 2,
    explicacao:
    "É o começo do golpe do falso parente: a pessoa se passa por alguém da família e depois pede dinheiro. Ligue para o número antigo ou faça uma pergunta que só a pessoa saberia.",
    padroes: [
    /(mudei de numero|meu novo numero|novo numero|numero novo|novo whatsapp|perdi meu celular|celular quebrou|troquei de numero)/,
    ],
},
{
    id: "tem_link",
    titulo: "Contém link",
    pontos: 1,
    explicacao:
    "Links em mensagens inesperadas são o caminho mais comum para páginas falsas. Use a análise de link antes de clicar.",
    padroes: [
    /https?:\/\//,
    /\bwww\./,
    /\b[a-z0-9-]+\.(com|net|org|top|xyz|site|online|link|info|club)(\.br)?\b/,
    /\b(bit\.ly|tinyurl|cutt\.ly|t\.ly)\b/,
    ],
},
];

const RESUMOS_MENSAGEM = {
    alto: "Vários sinais de golpe. Não responda, não clique e não informe nenhum dado. Se a mensagem diz ser do seu banco, ligue você mesmo para o número oficial que está no cartão ou no aplicativo.",
    medio:
    "Há sinais de alerta. Desconfie, não clique em links e confirme por um canal oficial antes de fazer qualquer coisa.",
    baixo:
    "Nenhum sinal forte foi encontrado, mas isso não garante que a mensagem seja segura. Em caso de dúvida, confirme por um canal oficial.",
};

function normalizarTexto(texto) {
    return String(texto || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function ocorrenciaNegada(texto, inicio, trecho) {
    const antes = texto.slice(0, inicio);
    const contexto = antes.slice(-100);

    const separadores = [
        contexto.lastIndexOf("."),
        contexto.lastIndexOf("!"),
        contexto.lastIndexOf("?"),
        contexto.lastIndexOf(";"),
        contexto.lastIndexOf(","),
        contexto.lastIndexOf(" mas "),
        contexto.lastIndexOf(" porem "),
        contexto.lastIndexOf(" contudo "),
        contexto.lastIndexOf(" entretanto "),
        contexto.lastIndexOf(" apenas "),
        contexto.lastIndexOf(" somente "),
        contexto.lastIndexOf(" so ")
    ];

    const inicioContexto = Math.max(...separadores);
    const contextoLocal = contexto.slice(inicioContexto + 1).trim();

    const negacaoDireta =
        /\b(nao|nunca|jamais)\b(?:\s+(?:por favor|me|nos|lhe|te)\b)*\s*$/i
        .test(contextoLocal);

    const acaoNegadaAntes =
        /\b(nao|nunca|jamais)\b.{0,35}\b(envie|enviar|informe|informar|passe|passar|mande|mandar|digite|fale|falar|confirme|confirmar|repasse|faca|fazer|faz|realize|pague|pagar|deposite|depositar)\b/i
        .test(contextoLocal);

    const acaoNegadaNoTrecho =
        /\b(nao|nunca|jamais)\s+(?:por favor\s+)?(?:envie|enviar|informe|informar|passe|passar|mande|mandar|digite|fale|falar|confirme|confirmar|repasse|faca|fazer|faz|realize|pague|pagar|deposite|depositar)\b/i
        .test(trecho);

    const negacaoDeNecessidade =
        /\b(nao|nunca|jamais)\s+(?:precisa|precisam|e necessario|eh necessario|deve|deveria)\b.{0,35}\b(envie|enviar|informe|informar|passe|passar|mande|mandar|digite|fale|falar|confirme|confirmar|repasse|faca|fazer|faz|realize|pague|pagar|deposite|depositar)\b/i
        .test(contextoLocal);

    return negacaoDireta ||
        acaoNegadaAntes ||
        acaoNegadaNoTrecho ||
        negacaoDeNecessidade;
}

function padraoTemCorrespondenciaNaoNegada(texto, padrao) {
    const flags = padrao.flags.includes("g")
        ? padrao.flags
        : padrao.flags + "g";

    const regex = new RegExp(padrao.source, flags);

    let resultado;

    while ((resultado = regex.exec(texto)) !== null) {
        if (!ocorrenciaNegada(texto, resultado.index, resultado[0])) {
            return true;
        }

        if (resultado[0].length === 0) {
            regex.lastIndex++;
        }
    }

    return false;
}

function analisarMensagem(texto) {
    const t = normalizarTexto(texto);

    if (!t) {
        return {
            nivel: "baixo",
            pontos: 0,
            sinais: [],
            resumo: "Cole uma mensagem para analisar.",
            vazio: true,
        };
    }

    const sinais = [];
    let pontos = 0;

    for (const sinal of SINAIS_MENSAGEM) {
        const encontrouSinal = sinal.padroes.some((padrao) =>
            padraoTemCorrespondenciaNaoNegada(t, padrao)
        );

        if (encontrouSinal) {
            sinais.push({
                id: sinal.id,
                titulo: sinal.titulo,
                explicacao: sinal.explicacao,
                pontos: sinal.pontos,
            });

            pontos += sinal.pontos;
        }
    }

    sinais.sort((a, b) => b.pontos - a.pontos);

    let nivel = "baixo";

    if (pontos >= LIMITE_ALTO) nivel = "alto";
    else if (pontos >= LIMITE_MEDIO) nivel = "medio";

    return {
        nivel,
        pontos,
        sinais,
        resumo: RESUMOS_MENSAGEM[nivel],
        vazio: false,
    };
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { analisarMensagem, normalizarTexto };
}
