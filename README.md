
# Rastro

### Ferramenta de rastreamento e prevenção de golpes digitais.

**Identifique sinais suspeitos. Compreenda os riscos. Saiba como agir.**

O **Rastro** é uma aplicação web gratuita desenvolvida para auxiliar pessoas na identificação de possíveis golpes digitais e na compreensão dos riscos presentes em mensagens e endereços eletrônicos.

A plataforma reúne três frentes principais: **análise, educação e orientação**. Permite investigar mensagens e links suspeitos, conhecer diferentes modalidades de fraude e encontrar orientações práticas para quem já foi vítima.

<p align="center">
  <a href="https://tatucode.com.br">
    <strong>ACESSAR O RASTRO →</strong>
  </a>
</p>

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Por que o Rastro existe?](#por-que-o-rastro-existe)
- [Funcionalidades](#funcionalidades)
- [Demonstração](#demonstração)
- [Como funciona a análise](#como-funciona-a-análise)
- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Privacidade e tratamento de dados](#privacidade-e-tratamento-de-dados)
- [Limitações conhecidas](#limitações-conhecidas)
- [Executando localmente](#executando-localmente)
- [Testes automatizados](#testes-automatizados)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Desenvolvimento e uso de inteligência artificial](#desenvolvimento-e-uso-de-inteligência-artificial)
- [Documentação](#documentação)
- [Licença](#licença)
- [Acesso ao projeto](#acesso-ao-projeto)

---

## Sobre o projeto

Os golpes digitais estão presentes em diferentes situações do cotidiano. Criminosos utilizam engenharia social, páginas fraudulentas, mensagens falsas e informações pessoais para construir abordagens convincentes e induzir pessoas a compartilhar dados, realizar pagamentos ou acessar conteúdos maliciosos.

O Rastro surgiu no **Hackathon de Natal do Papo de Dev RJ 2026**, cujo tema foi segurança pública.

A proposta é transformar conhecimentos de segurança da informação em uma ferramenta acessível, permitindo que pessoas com diferentes níveis de familiaridade tecnológica compreendam melhor os sinais de possíveis fraudes.

Desenvolvido com HTML, CSS e JavaScript puro, o Rastro funciona diretamente no navegador, sem exigir instalação ou cadastro.

## Por que o Rastro existe?

Uma tentativa de golpe nem sempre apresenta sinais evidentes.

Depois de um vazamento de dados, por exemplo, criminosos podem utilizar informações verdadeiras, como nome, CPF e outros dados pessoais, para construir abordagens que aparentam legitimidade.

Nesse cenário, reconhecer características suspeitas e compreender como agir são medidas importantes de prevenção.

O Rastro busca aproximar a segurança digital do cotidiano das pessoas, oferecendo recursos de análise, conteúdos educativos e orientações para situações de fraude.

## Funcionalidades

### 1. Analisador de mensagens

Permite inserir mensagens suspeitas para identificar características frequentemente associadas a tentativas de fraude.

Entre os indicadores analisados estão:

- Solicitações de senhas e códigos de verificação.
- Pedidos de transferências e pagamentos.
- Linguagem de urgência e pressão psicológica.
- Tentativas de obter informações pessoais.
- Mensagens que simulam instituições e centrais de atendimento.

O resultado apresenta uma classificação acompanhada de explicações sobre os sinais identificados.

### 2. Analisador de links

Examina endereços eletrônicos em busca de características que possam indicar tentativas de fraude ou imitação de serviços legítimos.

Entre as verificações realizadas estão:

- Domínios semelhantes aos de marcas conhecidas.
- Possíveis erros de digitação.
- Caracteres Unicode que imitam letras convencionais.
- Encurtadores de links.
- Subdomínios e estruturas suspeitas.
- Palavras e padrões associados a páginas fraudulentas.

A comparação de domínios utiliza técnicas como a **distância de Levenshtein** e verificações de transposição de caracteres.

### 3. Biblioteca educativa de golpes

Apresenta histórias fictícias baseadas em situações comuns de fraude digital:

- Falsa central bancária.
- Falsa emergência familiar.
- Golpe relacionado a vazamento de dados.
- Falsa taxa de entrega.

Cada exemplo apresenta a abordagem utilizada, os sinais de alerta, formas de prevenção e orientações relacionadas à situação.

### 4. Caí no golpe

Área dedicada à orientação de pessoas que já sofreram algum tipo de fraude.

Disponibiliza um checklist interativo organizado em três momentos:

- **Agora, nos primeiros minutos:** medidas iniciais para interromper o contato e proteger contas e recursos financeiros.
- **Ainda hoje:** preservação de evidências, registro de ocorrência e comunicação com instituições.
- **Nos próximos dias:** acompanhamento e cuidados preventivos diante de novas tentativas de fraude.

A página também reúne links para canais externos de ajuda e denúncia, incluindo serviços da Polícia Civil, Polícia Federal, plataformas digitais e instituições financeiras.

O checklist utiliza armazenamento local no navegador para preservar o progresso das marcações e oferece a opção de reiniciar o preenchimento.

### 5. Experiência de utilização

- Interface responsiva para diferentes tamanhos de tela.
- Alternância entre tema claro e escuro.
- Navegação simplificada.
- Elementos visuais e orientações para facilitar a compreensão.
- Acesso aos analisadores sem necessidade de cadastro.

---

## Demonstração

### Página inicial

Apresentação do projeto e acesso às principais funcionalidades.

![Página inicial do Rastro](docs/imagens/rastro-inicio.png)

### Analisador de mensagens

Identificação de características suspeitas em mensagens.

![Analisador de mensagens](docs/imagens/rastro-analisador-msg.png)

### Analisador de links

Verificação de características estruturais e possíveis imitações de domínios.

![Analisador de links](docs/imagens/rastro-analisador-link.png)

### Checklist de orientação

Orientações organizadas para pessoas que já foram vítimas de golpes.

![Checklist do Rastro](docs/imagens/rastro-checklist.png)

![Continuação do checklist do Rastro](docs/imagens/rastro-checklist-2.png)

### Biblioteca educativa

Exemplos fictícios de diferentes modalidades de fraude digital.

![Biblioteca educativa de golpes](docs/imagens/rastro-golpes.png)

---

## Como funciona a análise

O Rastro utiliza regras próprias implementadas em JavaScript para identificar características que podem estar associadas a golpes digitais.

### Análise de mensagens

O analisador utiliza expressões regulares e verificações específicas para procurar padrões relacionados a:

- Solicitações de informações pessoais.
- Pedidos de pagamentos e transferências.
- Linguagem de urgência.
- Tentativas de obtenção de credenciais.
- Abordagens que simulam instituições e serviços.

### Análise de links

O analisador realiza verificações estruturais e comparações entre caracteres e nomes de domínio.

Entre as técnicas utilizadas estão:

- Análise da estrutura do endereço eletrônico.
- Comparação aproximada de nomes de domínio.
- Distância de Levenshtein.
- Identificação de possíveis transposições de caracteres.
- Verificação de caracteres Unicode potencialmente confundíveis.

A ferramenta também utiliza uma lista interna de 21 marcas para auxiliar na identificação de possíveis imitações.

### Classificação dos resultados

Após o processamento, os analisadores apresentam uma classificação em três níveis:

| Classificação | Interpretação |
|---|---|
| **Alto risco** | Presença de diversos sinais suspeitos. |
| **Médio risco** | Presença de características que merecem atenção. |
| **Baixo risco** | Ausência de sinais fortes identificados pelas regras atuais. |

A classificação representa uma avaliação baseada nos critérios implementados. Não constitui confirmação definitiva de que uma mensagem ou um endereço eletrônico seja fraudulento ou legítimo.

---

## Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estrutura e organização das páginas. |
| CSS3 | Estilização, responsividade e temas. |
| JavaScript | Lógica de análise e interatividade. |
| Expressões regulares | Identificação de padrões em mensagens. |
| Unicode | Verificações relacionadas a caracteres potencialmente confundíveis. |
| LocalStorage | Persistência local do progresso do checklist. |
| Node.js | Execução dos testes automatizados. |
| tldts | Identificação de domínios e subdomínios com base na Public Suffix List. |
| GitHub Actions | Automação da execução dos testes. |

O projeto utiliza JavaScript puro, sem frameworks de desenvolvimento frontend ou backend próprio.

---

## Privacidade e tratamento de dados

A análise de mensagens e links acontece diretamente no navegador do usuário.

O Rastro foi desenvolvido para que os conteúdos inseridos nos analisadores não precisem ser enviados a servidores externos.

**Características de privacidade:**

- Não envia o conteúdo analisado para servidores externos.
- Não abre automaticamente os links inseridos.
- Não exige cadastro para utilizar os analisadores.
- Não armazena o conteúdo das análises.
- Utiliza armazenamento local exclusivamente para preservar o progresso do checklist.

O usuário deve continuar tomando cuidado ao inserir informações pessoais em qualquer ambiente digital.

---

## Limitações conhecidas

O Rastro utiliza regras próprias de análise para identificar possíveis sinais de golpes digitais. Sua capacidade de reconhecimento depende das características analisadas e dos critérios implementados.

Atualmente:

- O analisador de links utiliza uma lista interna de 21 marcas.
- Não realiza consultas em tempo real a bases externas de reputação ou inteligência de ameaças.
- Determinados domínios fraudulentos podem não apresentar sinais suficientes para serem identificados.
- Conteúdos legítimos podem eventualmente apresentar características consideradas suspeitas.
- Os canais de ajuda e denúncia são serviços externos, sujeitos aos procedimentos das respectivas instituições.

Uma classificação de baixo risco não garante que uma mensagem ou um link seja seguro.

O Rastro deve ser utilizado como ferramenta de apoio à análise e à tomada de decisões, não como substituto de soluções profissionais de segurança, instituições financeiras ou autoridades.

---

## Executando localmente

O Rastro é uma aplicação web estática e pode ser executado localmente.

### 1. Clone o repositório

```bash
git clone https://github.com/tatucode/rastro.git
```

### 2. Acesse a pasta do projeto

```bash
cd rastro
```

### 3. Execute a aplicação

Abra o arquivo `index.html` no navegador.

Também é possível utilizar a extensão **Live Server**, no Visual Studio Code, para executar o projeto em um servidor local de desenvolvimento.

---

## Testes automatizados

O projeto possui testes automatizados para verificar o comportamento dos analisadores de mensagens e links.

Para executá-los localmente, é necessário ter o Node.js instalado.

```bash
node --test tests/*.test.cjs
```

Os testes também são executados automaticamente pelo GitHub Actions a cada atualização da branch principal e em solicitações de pull request.

---

## Estrutura do projeto

```text
rastro/
├── .github/
│   └── workflows/
│       └── rastro-tests.yml
├── css/
│   └── style.css
├── docs/
│   ├── imagens/
│   │   ├── rastro-inicio.png
│   │   ├── rastro-analisador-msg.png
│   │   ├── rastro-analisador-link.png
│   │   ├── rastro-checklist.png
│   │   ├── rastro-checklist-2.png
│   │   └── rastro-golpes.png
│   └── perguntas-projeto.md
├── img/
│   ├── logo-dark.svg
│   ├── logo-light.svg
│   ├── golpe-falso-parente.svg
│   ├── golpe-falso-suporte.svg
│   ├── golpe-link-encomenda.svg
│   └── golpe-pos-vazamento.svg
├── js/
│   ├── vendor/
│   │   └── tldts.umd.min.js
│   ├── analisador-link.js
│   ├── analisador-mensagem.js
│   ├── analisador-ui.js
│   ├── checklist.js
│   ├── golpes.js
│   └── tema.js
├── tests/
│   └── rastro.test.cjs
├── .gitignore
├── LICENSE
├── README.md
├── THIRD-PARTY-NOTICES
├── analisador.html
├── denuncia.html
├── golpes.html
└── index.html
```

---

## Desenvolvimento e uso de inteligência artificial

Durante o desenvolvimento, ferramentas de inteligência artificial foram utilizadas como apoio à elaboração, organização e revisão de partes do código e da documentação.

As ferramentas **Claude e ChatGPT** auxiliaram em atividades relacionadas ao desenvolvimento, análise de soluções e revisão de conteúdo.

As decisões sobre a proposta, as funcionalidades, a estrutura e a direção do projeto foram conduzidas pelo autor.

A inteligência artificial foi utilizada como recurso auxiliar, não como integrante da equipe ou autora independente do projeto.

---

## Documentação

Para conhecer melhor a proposta, o impacto social, o funcionamento e as decisões de desenvolvimento, consulte:

[Documentação do projeto — perguntas e respostas](docs/perguntas-projeto.md).

---

## Licença

O Rastro é distribuído sob a licença MIT.

Consulte o arquivo [LICENSE](LICENSE) para conhecer os termos de utilização, modificação e distribuição do projeto.

---

## Acesso ao projeto

- **Aplicação publicada:** https://tatucode.com.br
- **Repositório GitHub:** https://github.com/tatucode/rastro

---

<p align="center">
  <strong>Rastro</strong><br>
  Rastreamento e prevenção de golpes digitais.
  <br><br>
  <em>Porque segurança digital não deve ser um conhecimento restrito a quem entende de tecnologia. Deve ser acessível a todos.</em>
</p>
