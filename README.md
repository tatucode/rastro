# Rastro

> **Ferramenta de rastreamento e prevenção de golpes digitais.**
>
> Identifique sinais suspeitos. Compreenda os riscos. Saiba como agir.

**Hackathon de Natal, Papo de Dev RJ, 2026**  
**Tema:** Segurança Pública  
**Participante:** Pedro Victor Pereira Alves  
**Área de atuação:** Cibersegurança  
**Formato da entrega:** Aplicação web  
**Pitch:** Descritivo completo com capturas de tela no documento complementar  
**Perfil para divulgação em caso de premiação:** [Instagram, @tatucode](https://www.instagram.com/tatucode/)

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Acesso à entrega](#acesso-à-entrega)
- [Versão entregue](#versão-entregue)
- [Funcionalidades e resultados](#funcionalidades-e-resultados)
  - [1. Analisador de mensagens](#1-analisador-de-mensagens)
  - [2. Analisador de links](#2-analisador-de-links)
  - [3. Biblioteca educativa de golpes](#3-biblioteca-educativa-de-golpes)
  - [4. Caí no golpe](#4-caí-no-golpe)
  - [5. Experiência de utilização](#5-experiência-de-utilização)
- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Como executar e testar](#como-executar-e-testar)
- [Percurso para avaliação](#percurso-para-avaliação)
- [Configuração e variáveis de ambiente](#configuração-e-variáveis-de-ambiente)
- [Organização do projeto](#organização-do-projeto)
- [Documentação complementar](#documentação-complementar)
- [Limitações e próximos passos](#limitações-e-próximos-passos)
- [Desenvolvimento e uso de inteligência artificial](#desenvolvimento-e-uso-de-inteligência-artificial)
- [Licença](#licença)

---

## Sobre o projeto

O Rastro é uma aplicação web gratuita desenvolvida para auxiliar pessoas na identificação de possíveis golpes digitais e na compreensão dos riscos presentes em mensagens e endereços eletrônicos.

O projeto surgiu no Hackathon de Natal do Papo de Dev RJ 2026, cujo tema é Segurança Pública, a partir da percepção de que muitas pessoas encontram dificuldades para reconhecer fraudes digitais e identificar medidas adequadas quando são expostas a essas situações.

Criminosos utilizam engenharia social, páginas fraudulentas, mensagens falsas e informações pessoais para construir abordagens convincentes e induzir pessoas a compartilhar dados, realizar pagamentos ou acessar conteúdos maliciosos.

Diante desse cenário, o Rastro transforma conhecimentos de segurança da informação em uma ferramenta acessível, reunindo três frentes principais: **análise, educação e orientação**.

A plataforma permite analisar mensagens e links suspeitos, conhecer modalidades comuns de fraude por meio de exemplos educativos e encontrar orientações práticas para pessoas que já foram vítimas.

Desenvolvido com HTML, CSS e JavaScript, o Rastro funciona diretamente no navegador, sem exigir cadastro ou instalação de um programa.

## Acesso à entrega

**Aplicação publicada na HostGator:**  
https://tatucode.com.br

**Código-fonte:**  
https://github.com/tatucode/rastro

**Documentação complementar:**  
[docs/perguntas-projeto.md](docs/perguntas-projeto.md)

A aplicação pode ser acessada diretamente pelo navegador, tanto em computadores quanto em dispositivos móveis.

## Versão entregue

**Identificação da versão:** v1.0-entrega

**Link do commit:** https://github.com/tatucode/rastro/commit/2269bcf68fa2c7f2a9bf494f63f24ae1cdee0a73

A versão identificada acima corresponde ao código-fonte e aos materiais apresentados nesta submissão. A aplicação publicada e os documentos devem corresponder à mesma versão entregue.

O repositório será mantido acessível à organização durante o período de avaliação, conforme as regras do Hackathon.

## Funcionalidades e resultados

### 1. Analisador de mensagens

Permite inserir mensagens suspeitas para identificar características frequentemente associadas a tentativas de fraude.

Entre os indicadores analisados estão:

- Solicitações de senhas e códigos de verificação.
- Pedidos de transferências e pagamentos.
- Linguagem de urgência e pressão psicológica.
- Tentativas de obter informações pessoais.
- Mensagens que simulam instituições e centrais de atendimento.

O resultado apresenta uma classificação de risco acompanhada de explicações sobre os sinais identificados, permitindo que o usuário compreenda quais características motivaram a avaliação.

### 2. Analisador de links

Examina endereços eletrônicos em busca de características que possam indicar tentativas de fraude ou imitação de serviços legítimos.

Entre as verificações realizadas estão:

- Domínios semelhantes aos de marcas conhecidas.
- Possíveis erros de digitação e variações na escrita de domínios.
- Caracteres Unicode que podem imitar letras convencionais.
- Encurtadores de links.
- Subdomínios e estruturas suspeitas.
- Palavras e padrões associados a páginas fraudulentas.

A comparação de domínios utiliza técnicas como a distância de Levenshtein e verificações de transposição de caracteres. A análise também utiliza a biblioteca `tldts` para interpretar a estrutura dos domínios com base na Public Suffix List.

O objetivo é identificar características que merecem atenção, especialmente em endereços que tentam reproduzir a identidade de serviços e instituições legítimas.

### 3. Biblioteca educativa de golpes

Apresenta histórias fictícias baseadas em situações comuns de fraude digital:

- Falsa central bancária.
- Falsa emergência familiar.
- Golpe relacionado a vazamento de dados.
- Falsa taxa de entrega.

Cada exemplo apresenta a abordagem utilizada, os sinais de alerta, formas de prevenção e orientações relacionadas à situação.

Os cenários apresentados têm finalidade educativa e não representam ocorrências reais.

### 4. Caí no golpe

Área dedicada à orientação de pessoas que já sofreram algum tipo de fraude.

Disponibiliza um checklist interativo organizado em três momentos:

- **Agora, nos primeiros minutos:** medidas iniciais para interromper o contato e proteger contas e recursos financeiros.
- **Ainda hoje:** preservação de evidências, registro de ocorrência e comunicação com instituições.
- **Nos próximos dias:** acompanhamento e cuidados preventivos diante de novas tentativas de fraude.

A página também reúne links para canais externos de ajuda e denúncia, incluindo serviços de instituições financeiras, autoridades e plataformas digitais.

O checklist utiliza armazenamento local no navegador para preservar o progresso das marcações e oferece a opção de reiniciar o preenchimento.

O Rastro fornece orientações e direciona o usuário a canais externos, mas não realiza denúncias, registros de ocorrência ou comunicações em nome da vítima.

### 5. Experiência de utilização

- Interface responsiva para diferentes tamanhos de tela.
- Alternância entre tema claro e escuro.
- Navegação simplificada.
- Elementos visuais e orientações para facilitar a compreensão.
- Acesso aos analisadores sem necessidade de cadastro.

## Tecnologias utilizadas

| Tecnologia | Aplicação |
| --- | --- |
| HTML5 | Estrutura e organização das páginas. |
| CSS3 | Estilização, responsividade e temas. |
| JavaScript | Lógica de análise e interatividade. |
| Expressões regulares | Identificação de padrões em mensagens. |
| Unicode | Verificações relacionadas a caracteres potencialmente confundíveis. |
| LocalStorage | Persistência local do progresso do checklist. |
| tldts | Identificação de domínios e subdomínios com base na Public Suffix List. |
| Node.js | Execução dos testes automatizados. |
| GitHub Actions | Automação da execução dos testes. |

O projeto utiliza JavaScript puro, sem frameworks de desenvolvimento frontend ou backend próprio.

## Como executar e testar

O Rastro é uma aplicação web estática e pode ser acessado diretamente pelo navegador.

### Acesso à versão publicada

1. Abra https://tatucode.com.br.
2. Utilize a navegação para acessar as funcionalidades disponíveis.
3. Explore os analisadores, a biblioteca educativa e a área de orientação.

### Execução local

Para consultar o código e executar a aplicação localmente:

**1. Clone o repositório:**

```bash
git clone https://github.com/tatucode/rastro.git
```

**2. Acesse a pasta do projeto:**

```bash
cd rastro
```

**3. Abra o arquivo `index.html` no navegador.**

Também é possível utilizar a extensão Live Server, no Visual Studio Code, para executar o projeto em um servidor local de desenvolvimento.

### Testes automatizados

O projeto possui testes automatizados para verificar o comportamento dos analisadores de mensagens e links.

É necessário ter o Node.js instalado.

Execute:

```bash
node --test tests/*.test.cjs
```

Os testes também são executados automaticamente pelo GitHub Actions a cada atualização da branch principal e em solicitações de pull request.

## Percurso para avaliação

O percurso abaixo permite que a organização consulte as principais funcionalidades da aplicação e observe seus resultados.

**1. Acesse a página inicial**

Abra https://tatucode.com.br e utilize a navegação para conhecer as áreas disponíveis.

**2. Teste o analisador de mensagens**

- Entre na área de análise.
- Selecione a opção de análise de mensagens.
- Clique em **Usar exemplo fictício**.
- Execute a análise.
- Confira a classificação de risco e as explicações dos sinais identificados.

**3. Teste o analisador de links**

- Acesse a opção de análise de links.
- Utilize o exemplo fictício disponibilizado.
- Execute a análise.
- Confira as características identificadas na estrutura do endereço e a classificação apresentada.

**4. Explore a biblioteca educativa**

- Acesse a seção **Golpes**.
- Abra as histórias disponíveis.
- Consulte as abordagens fictícias, os sinais de alerta e as orientações preventivas.

**5. Teste a área de orientação para vítimas**

- Acesse a seção **Caí no golpe**.
- Selecione uma situação.
- Explore as orientações e o checklist.
- Marque algumas tarefas e recarregue a página para verificar a persistência das marcações.
- Explore a opção de reiniciar o checklist e sua confirmação.

Os exemplos utilizados nos analisadores e na biblioteca educativa são fictícios e destinados à demonstração das funcionalidades. As classificações apresentadas são resultados das regras implementadas na aplicação, não confirmações definitivas de fraude ou legitimidade.

## Configuração e variáveis de ambiente

O Rastro é uma aplicação web estática, executada diretamente no navegador.

**Não existem variáveis de ambiente obrigatórias ou opcionais para executar a aplicação.**

O projeto não possui backend próprio, não exige configuração de credenciais e não necessita de serviços externos para executar seus analisadores.

A biblioteca `tldts` utilizada pelo analisador de links já está incluída no repositório, em `js/vendor/tldts.umd.min.js`.

## Organização do projeto

A estrutura principal do repositório está organizada da seguinte maneira:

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

## Documentação complementar

Consulte o documento [docs/perguntas-projeto.md](docs/perguntas-projeto.md), que apresenta as respostas às quatro perguntas obrigatórias do Hackathon:

1. Motivação para o desenvolvimento.
2. Impacto social do projeto.
3. Funcionamento da solução.
4. Pitch do projeto.

O documento também apresenta a bibliografia utilizada para fundamentar as informações e orientações relacionadas ao projeto, além de capturas de tela da aplicação.

## Limitações e próximos passos

O Rastro utiliza regras próprias de análise para identificar possíveis sinais de golpes digitais em mensagens e endereços eletrônicos. Sua capacidade de reconhecimento depende das características analisadas e dos critérios implementados.

O analisador de mensagens utiliza padrões e regras internas para identificar características frequentemente associadas a abordagens fraudulentas. Por isso, mensagens que utilizem estratégias diferentes das previstas podem não ser identificadas, enquanto comunicações legítimas podem apresentar sinais considerados suspeitos.

No caso dos links, o analisador utiliza uma lista interna e curada de marcas e domínios oficiais conhecidos para identificar possíveis tentativas de imitação. Essa lista pode ser ampliada conforme a evolução do projeto.

A identificação é baseada em regras heurísticas, análise de similaridade entre nomes de domínio e reconhecimento de domínios cadastrados. Por isso, o mecanismo pode não identificar marcas ainda não incluídas na base, além de apresentar falsos positivos ou negativos.

O reconhecimento de um domínio oficial na base não garante que todo o conteúdo hospedado nele seja seguro. O analisador não utiliza inteligência de ameaças em tempo real nem consulta serviços externos de reputação de URLs.

Outras limitações da aplicação incluem:

- Os canais de ajuda e denúncia são serviços externos, sujeitos aos procedimentos das respectivas instituições.
- O Rastro não realiza denúncias ou registros de ocorrência diretamente.
- Uma classificação de baixo risco não garante que uma mensagem ou um link seja seguro.

O Rastro deve ser utilizado como ferramenta de apoio à análise e à tomada de decisões, não como substituto de soluções profissionais de segurança, instituições financeiras ou autoridades.

Entre as possibilidades de evolução estão:

- Ampliação da lista de marcas e instituições utilizadas na comparação de domínios.
- Aprimoramento das regras de identificação de mensagens e links suspeitos.
- Inclusão de novas categorias de golpes na biblioteca educativa.
- Ampliação e atualização dos canais externos de ajuda e denúncia.
- Expansão das orientações destinadas a pessoas que já foram vítimas.
- Possíveis integrações com fontes externas confiáveis de inteligência sobre ameaças, mediante avaliação técnica e de privacidade.

Essas possibilidades representam melhorias futuras e não funcionalidades atualmente disponíveis na aplicação.

## Desenvolvimento e uso de inteligência artificial

Durante o desenvolvimento, ferramentas de inteligência artificial foram utilizadas como apoio à elaboração, organização e revisão de partes do código e da documentação.

As ferramentas Claude e ChatGPT auxiliaram em atividades relacionadas ao desenvolvimento, análise de soluções e revisão de conteúdo.

As decisões sobre a proposta, as funcionalidades, a estrutura e a direção do projeto foram conduzidas pelo autor.

A inteligência artificial foi utilizada como recurso auxiliar, não como integrante da equipe ou autora independente do projeto.

## Licença

O Rastro é distribuído sob a licença MIT.

Consulte o arquivo [LICENSE](LICENSE) para conhecer os termos de utilização, modificação e distribuição do projeto.

A biblioteca de terceiros utilizada pelo projeto possui seus respectivos avisos de licença em [THIRD-PARTY-NOTICES](THIRD-PARTY-NOTICES).

---

<p align="center">
  <strong>Rastro</strong><br>
  Rastreamento e prevenção de golpes digitais.
  <br><br>
  <em>Porque segurança digital não deve ser um conhecimento restrito a quem entende de tecnologia. Deve ser acessível a todos.</em>
</p>