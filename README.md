# Rastro

### Identifique sinais de golpes digitais antes que seja tarde.

**Rastro** é uma aplicação web desenvolvida para auxiliar pessoas na identificação de possíveis golpes digitais. A ferramenta permite analisar mensagens e links suspeitos, conhecer diferentes modalidades de fraude e acessar orientações para quem já foi vítima.

<p align="center">
  <a href="https://tatucode.com.br">
    <strong>Acessar o Rastro</strong>
  </a>
</p>

## Sobre o projeto

Os golpes digitais estão presentes em diferentes situações do cotidiano, utilizando mensagens falsas, páginas fraudulentas, engenharia social e informações pessoais para enganar vítimas.

O Rastro surgiu com a proposta de transformar conceitos de segurança da informação em uma ferramenta acessível, permitindo que qualquer pessoa possa investigar sinais suspeitos e compreender melhor os riscos envolvidos em suas interações digitais.

O projeto foi desenvolvido utilizando HTML, CSS e JavaScript puro, com processamento realizado diretamente no navegador.

## Funcionalidades

### 1. Analisador de mensagens

Permite inserir mensagens suspeitas para identificar características frequentemente associadas a tentativas de fraude, como:

- Solicitações de senhas e códigos de verificação.
- Pedidos de transferências e pagamentos.
- Linguagem de urgência e pressão psicológica.
- Tentativas de obter informações pessoais.
- Mensagens que simulam instituições e centrais de atendimento.

### 2. Analisador de links

Examina endereços eletrônicos em busca de características que possam indicar tentativas de fraude, incluindo:

- Domínios semelhantes aos de marcas conhecidas.
- Possíveis erros de digitação.
- Caracteres Unicode que imitam letras convencionais.
- Encurtadores de links.
- Subdomínios e estruturas suspeitas.
- Palavras e padrões associados a páginas fraudulentas.

A comparação de domínios utiliza técnicas como a distância de Levenshtein e a identificação de transposições de caracteres.

### 3. Biblioteca educativa de golpes

Apresenta quatro histórias fictícias baseadas em situações comuns de fraude digital:

- Falsa central bancária.
- Falsa emergência familiar.
- Golpe relacionado a vazamento de dados.
- Falsa taxa de entrega.

Cada história apresenta os sinais de alerta, o funcionamento da abordagem, formas de prevenção e orientações para quem já foi vítima.

### 4. Caí no golpe

Área dedicada à orientação de pessoas que já sofreram algum tipo de fraude.

Disponibiliza um checklist interativo com medidas relacionadas à proteção de contas, movimentações financeiras, preservação de evidências e busca por canais oficiais de atendimento.

O progresso das marcações é preservado localmente no navegador.

### 5. Interface responsiva

- Layout adaptável a diferentes tamanhos de tela.
- Alternância entre tema claro e escuro.
- Navegação simplificada.
- Interface desenvolvida para facilitar o acesso às informações.

## Demonstração

### Página inicial

![Página inicial do Rastro](docs/imagens/rastro-inicio.png)

### Analisador de mensagens

![Analisador de mensagens](docs/imagens/rastro-analisador-msg.png)

### Analisador de links

![Analisador de links](docs/imagens/rastro-analisador-link.png)

### Checklist para vítimas

![Checklist Caí no golpe](docs/imagens/rastro-checklist.png)

### Biblioteca educativa

![Biblioteca de golpes](docs/imagens/rastro-golpes.png)

## Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização, responsividade e temas |
| JavaScript | Lógica de análise e interatividade |
| Regular Expressions | Identificação de padrões em mensagens |
| LocalStorage | Persistência local do checklist |

O projeto não utiliza frameworks JavaScript ou backend próprio.

## Como executar localmente

O Rastro é uma aplicação estática e pode ser executado diretamente no navegador.

**1. Clone o repositório:**

```bash
git clone https://github.com/tatucode/rastro.git
```

**2. Acesse a pasta do projeto:**

```bash
cd rastro
```

**3. Execute a aplicação:**

Abra o arquivo `index.html` no navegador.

Também é possível utilizar a extensão Live Server no Visual Studio Code para executar o projeto em um servidor local de desenvolvimento.

## Como funciona a análise

O Rastro utiliza um conjunto de regras próprias implementadas em JavaScript para identificar características suspeitas.

No analisador de mensagens, expressões regulares e verificações específicas procuram padrões relacionados a solicitações de dados, pagamentos, urgência e outras características comuns em golpes.

No analisador de links, são realizadas verificações estruturais e comparações entre caracteres e nomes de domínio, buscando identificar possíveis imitações e erros de digitação.

Após o processamento, o sistema apresenta uma classificação em três níveis:

- **Alto risco:** presença de diversos sinais suspeitos.
- **Médio risco:** presença de características que merecem atenção.
- **Baixo risco:** ausência de sinais fortes identificados pelas regras atuais.

A classificação representa uma avaliação baseada nos critérios implementados, não uma confirmação definitiva sobre a segurança do conteúdo.

## Privacidade

A análise de mensagens e links acontece diretamente no navegador do usuário.

O Rastro:

- Não envia o conteúdo analisado para servidores externos.
- Não abre automaticamente os links inseridos.
- Não exige cadastro para utilizar os analisadores.
- Não armazena o conteúdo das análises.

O armazenamento local é utilizado apenas para preservar o progresso do checklist no navegador.

## Limitações conhecidas

O Rastro é uma ferramenta educativa e de apoio à identificação de possíveis sinais de fraude. Não substitui soluções profissionais de segurança, instituições financeiras ou autoridades.

Entre suas limitações estão:

- A lista interna de marcas possui cobertura limitada.
- Domínios recém-registrados podem não apresentar padrões reconhecidos.
- Páginas fraudulentas hospedadas em domínios legítimos podem não ser identificadas.
- As regras podem gerar falsos positivos e falsos negativos.
- Não existe consulta em tempo real a bases externas de inteligência de ameaças ou reputação de domínios.

Uma classificação de baixo risco não garante que uma mensagem ou um link seja seguro.

## Estrutura do projeto

```text
rastro/
├── css/
│   └── style.css
├── docs/
│   ├── imagens/
│   └── perguntas-projeto.md
├── img/
│   ├── logo-dark.svg
│   ├── logo-light.svg
│   ├── golpe-falso-parente.svg
│   ├── golpe-falso-suporte.svg
│   ├── golpe-link-encomenda.svg
│   └── golpe-pos-vazamento.svg
├── js/
│   ├── analisador-link.js
│   ├── analisador-mensagem.js
│   ├── analisador-ui.js
│   ├── checklist.js
│   ├── golpes.js
│   └── tema.js
├── analisador.html
├── denuncia.html
├── golpes.html
├── index.html
└── README.md
```

## Desenvolvimento e uso de inteligência artificial

Durante o desenvolvimento, ferramentas de inteligência artificial foram utilizadas como apoio à elaboração, organização e revisão de partes do código e da documentação.

O processo de desenvolvimento, as decisões sobre funcionalidades e a direção do projeto foram conduzidos pelo autor.

## Acesso ao projeto

**Aplicação publicada:** https://tatucode.com.br

**Repositório:** https://github.com/tatucode/rastro

---

Desenvolvido para incentivar a conscientização e a segurança no ambiente digital.