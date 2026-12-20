# Rastro — Documentação do Projeto

## 1. O que motivou a criação do projeto?

O Rastro nasceu da percepção de que golpes digitais podem atingir qualquer pessoa, independentemente de sua idade, experiência ou conhecimento sobre tecnologia.

Mensagens falsas, links maliciosos, tentativas de roubo de dados e golpes que utilizam informações pessoais são alguns exemplos de situações que podem causar prejuízos financeiros e comprometer a segurança das vítimas.

A proposta do projeto é oferecer uma ferramenta acessível que ajude as pessoas a identificar possíveis sinais de fraude antes de tomar uma decisão, além de orientar quem já foi vítima de um golpe sobre as primeiras medidas que pode adotar.

O objetivo não é substituir ferramentas profissionais de segurança, instituições financeiras ou autoridades, mas contribuir para a educação digital e a prevenção de golpes.

## 2. Qual é o impacto social do projeto?

O Rastro busca contribuir para a conscientização e a proteção dos usuários no ambiente digital.

Seu impacto social está relacionado a três pontos principais:

- **Prevenção:** ajudar as pessoas a reconhecer sinais suspeitos em mensagens e links antes de interagir com eles.
- **Educação digital:** apresentar exemplos de golpes, explicar como funcionam e mostrar quais comportamentos podem indicar uma tentativa de fraude.
- **Orientação às vítimas:** disponibilizar um checklist com medidas que podem ser adotadas por quem já caiu em um golpe, organizadas de acordo com a situação e a urgência.

A ferramenta foi pensada para ser simples e acessível, inclusive para pessoas que não possuem conhecimentos técnicos sobre segurança da informação.

## 3. Como o projeto funciona?

O Rastro é uma aplicação web desenvolvida com HTML, CSS e JavaScript puro, sem necessidade de instalação ou cadastro.

A aplicação possui três áreas principais:

### 3.1. Analisador de mensagens e links

O usuário pode inserir uma mensagem ou um endereço eletrônico para que o Rastro analise possíveis sinais de fraude.

No analisador de mensagens, são utilizadas regras e expressões regulares para identificar características frequentemente presentes em tentativas de golpe, como:

- Solicitações de senhas, códigos de verificação ou informações pessoais.
- Pedidos de transferências e pagamentos.
- Linguagem de urgência ou pressão psicológica.
- Mensagens que simulam centrais de atendimento e instituições.
- Tentativas de induzir o usuário a fornecer dados sensíveis.

No analisador de links, são verificadas características como:

- Semelhanças entre domínios e nomes de marcas.
- Possíveis erros de digitação e troca de caracteres.
- Presença de caracteres Unicode que podem imitar letras convencionais.
- Utilização de encurtadores de links.
- Subdomínios, hífens e terminações de domínio.
- Palavras e estruturas consideradas suspeitas.

Para comparar domínios semelhantes, o analisador utiliza a distância de Levenshtein e considera também transposições de caracteres, como a troca de posição entre letras vizinhas.

Ao final, a ferramenta apresenta uma classificação de risco — alto, médio ou baixo — acompanhada de explicações sobre os sinais identificados.

O processamento ocorre diretamente no navegador. O Rastro não abre os endereços inseridos, não envia o conteúdo analisado para servidores externos e não armazena o conteúdo das análises.

### 3.2. Área educativa: Golpes

A seção Golpes apresenta quatro histórias fictícias que simulam situações comuns de fraude digital:

1. **Falsa central bancária:** uma tentativa de enganar a vítima por meio de uma falsa comunicação de instituição financeira.
2. **Falsa emergência familiar:** um criminoso se passa por um familiar ou conhecido para solicitar dinheiro.
3. **Golpe relacionado a vazamento de dados:** informações pessoais são utilizadas para tornar uma abordagem fraudulenta mais convincente.
4. **Falsa taxa de entrega:** a vítima recebe uma comunicação sobre uma suposta taxa ou problema na entrega de uma encomenda.

Cada exemplo apresenta a situação, os sinais de alerta, a explicação de como o golpe funciona, formas de prevenção e orientações sobre o que fazer caso a pessoa já tenha sido vítima.

Os cenários, nomes e dados utilizados são fictícios e têm finalidade exclusivamente educativa.

### 3.3. Área "Caí no golpe"

Essa área foi desenvolvida para orientar pessoas que já sofreram algum tipo de fraude.

O usuário pode selecionar situações relacionadas ao ocorrido e acompanhar um checklist de medidas recomendadas.

Entre as orientações estão ações relacionadas a:

- Contato com a instituição financeira, quando houver movimentação ou prejuízo financeiro.
- Proteção de contas e alteração de credenciais comprometidas.
- Preservação de evidências, como mensagens, comprovantes e registros.
- Orientações para buscar os canais oficiais adequados.
- Consulta a recursos de segurança e orientação, como os disponibilizados pelo CERT.br e pelo Banco Central.

O checklist possui acompanhamento de progresso e utiliza o armazenamento local do navegador (`localStorage`) para preservar o estado das marcações.

O Rastro não registra boletins de ocorrência, não encaminha denúncias automaticamente e não possui integração direta com bancos ou autoridades.

## 4. Origem dos dados e funcionamento da análise

O Rastro não utiliza bases externas de inteligência contra ameaças, serviços de reputação de domínios ou consultas em tempo real para classificar os conteúdos.

As análises são realizadas por meio de regras próprias, expressões regulares e comparações de caracteres implementadas em JavaScript.

O analisador de links utiliza uma lista interna de 21 marcas para identificar possíveis semelhanças entre nomes de domínio. Essa lista é limitada e não contempla todas as marcas ou instituições existentes.

Os exemplos utilizados na aplicação são fictícios. Os domínios com terminação `.example`, assim como os nomes e valores apresentados nas histórias, são destinados à demonstração e não representam ocorrências reais.

As regras foram desenvolvidas com base em características conhecidas de golpes digitais e em referências sobre segurança da informação, identificação de phishing, vazamento de dados, estrutura de URLs e comparação de sequências de caracteres.

## 5. Limitações conhecidas

O Rastro é uma ferramenta educativa e de apoio à identificação de possíveis sinais de fraude. Portanto, seus resultados não devem ser interpretados como uma garantia de segurança ou como uma confirmação definitiva de que determinado conteúdo é malicioso.

Entre suas limitações estão:

- A lista interna de marcas possui apenas 21 entradas e pode não identificar imitações de marcas que não estejam cadastradas.
- Domínios recém-registrados ou ainda desconhecidos podem não apresentar características identificáveis pelas regras atuais.
- Páginas fraudulentas podem estar hospedadas em domínios legítimos ou comprometidos, dificultando sua identificação apenas pela análise do endereço.
- As regras podem gerar falsos positivos, classificando conteúdos legítimos como suspeitos.
- Também podem ocorrer falsos negativos, quando uma tentativa de fraude não apresenta os padrões reconhecidos pelo analisador.
- Não existe consulta a bases de reputação ou inteligência de ameaças em tempo real.

Por esse motivo, uma classificação de baixo risco não significa que um link ou uma mensagem seja necessariamente seguro.

## 6. Escalabilidade e possibilidades futuras

O projeto foi estruturado de maneira que suas funcionalidades possam receber melhorias e novas implementações.

Entre as possibilidades de evolução estão:

- Ampliação da lista de marcas e instituições utilizadas na comparação de domínios.
- Aprimoramento das regras de identificação de mensagens e links suspeitos.
- Inclusão de novas categorias de golpes na biblioteca educativa.
- Ampliação das orientações para vítimas.
- Desenvolvimento de um diretório de canais oficiais de atendimento e denúncia.
- Possíveis integrações com fontes externas confiáveis de inteligência sobre ameaças, mediante avaliação técnica e de privacidade.

Essas possibilidades representam melhorias futuras e não funcionalidades atualmente disponíveis na aplicação.

## 7. Pitch do projeto

O Rastro é uma ferramenta web criada para ajudar pessoas a reconhecer possíveis golpes digitais e saber como agir diante dessas situações.

Com ele, o usuário pode analisar mensagens e links suspeitos, conhecer exemplos educativos de fraudes e acessar um checklist com orientações para quem já foi vítima.

A proposta é transformar conceitos de segurança da informação em orientações simples, acessíveis e úteis no cotidiano.

Mais do que identificar possíveis ameaças, o Rastro busca incentivar uma postura mais consciente e preventiva no ambiente digital.

## 8. Uso de inteligência artificial

Durante o desenvolvimento do projeto, foi utilizada inteligência artificial como ferramenta de apoio para auxiliar na elaboração, organização e revisão de partes do código e da documentação.

A ferramenta Claude foi utilizada como apoio ao processo de desenvolvimento. As decisões sobre a proposta, as funcionalidades, a estrutura e a direção do projeto foram conduzidas pelo autor.

A inteligência artificial foi utilizada como recurso auxiliar, não como integrante da equipe ou autora independente do projeto.

## 9. Imagens do projeto

### Página inicial

![Página inicial do Rastro](imagens/rastro-inicio.png)

### Analisador de mensagens

![Analisador de mensagens do Rastro](imagens/rastro-analisador-msg.png)

### Analisador de links

![Analisador de links do Rastro](imagens/rastro-analisador-link.png)

### Checklist — Caí no golpe

![Checklist Caí no golpe](imagens/rastro-checklist.png)

### Biblioteca educativa — Golpes

![Página de golpes do Rastro](imagens/rastro-golpes.png)

## 10. Bibliografia

**B1 — CERT.br.** *Phishing e Outros Golpes*. Disponível em: https://cartilha.cert.br/fasciculos/#phishing-e-outros-golpes. Acesso em: 19 dez. 2026.

**B2 — CERT.br.** *Golpes: Caiu? Veja o que Fazer*. Maio de 2026. Disponível em: https://cartilha.cert.br/fasciculos/#golpes-o-que-fazer. Acesso em: 19 dez. 2026.

**B3 — Banco Central do Brasil.** *O que é e como funciona o Mecanismo Especial de Devolução (MED)?* Disponível em: https://www.bcb.gov.br/meubc/faqs/p/o-que-e-e-como-funciona-o-mecanismo-especial-de-devolucao-med. Acesso em: 19 dez. 2026.

**B4 — CERT.br.** *Vazamento de Dados*. Disponível em: https://cartilha.cert.br/fasciculos/#vazamento-de-dados. Acesso em: 19 dez. 2026.

**B5 — CERT.br.** *Cartilha de Segurança para Internet*. Disponível em: https://cartilha.cert.br/. Acesso em: 19 dez. 2026.

**B6 — Unicode Consortium.** *Unicode Technical Standard #39: Unicode Security Mechanisms*. Disponível em: https://www.unicode.org/reports/tr39/.

**B7 — IETF.** *RFC 3492: Punycode: A Bootstring encoding of Unicode for Internationalized Domain Names in Applications (IDNA)*. Março de 2003. Disponível em: https://www.rfc-editor.org/rfc/rfc3492.

**B8 — MDN Web Docs.** *URL: Web API*. Disponível em: https://developer.mozilla.org/en-US/docs/Web/API/URL.

**B9 — Referências acadêmicas sobre comparação de sequências e correção de erros de digitação:**

- LEVENSHTEIN, Vladimir I. *Binary codes capable of correcting deletions, insertions, and reversals*. Soviet Physics Doklady, v. 10, n. 8, 1966.
- DAMERAU, Fred J. *A technique for computer detection and correction of spelling errors*. Communications of the ACM, v. 7, n. 3, 1964.