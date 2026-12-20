# Rastro

**Ferramenta de rastreamento e prevenção de golpes digitais.**

## Documentação do Projeto
## 1. O que motivou a criação do projeto?

O Rastro surgiu da percepção de que golpes digitais representam um risco para pessoas com diferentes idades, experiências e níveis de conhecimento tecnológico.

Mensagens fraudulentas, links falsos, tentativas de roubo de dados e abordagens que exploram a confiança das pessoas são exemplos de situações que podem causar prejuízos financeiros e comprometer informações pessoais.

Além da exposição a essas ameaças, muitas pessoas encontram dificuldades para reconhecer sinais de fraude e, quando são vítimas, nem sempre sabem quais medidas tomar ou onde procurar ajuda.

Diante desse cenário, surgiu a proposta de desenvolver uma plataforma acessível que reúna recursos de análise, educação e orientação. O objetivo é facilitar o reconhecimento de possíveis golpes, explicar como essas abordagens funcionam e apresentar caminhos para quem precisa agir após uma fraude.

## 2. Qual é o impacto social do projeto?

O **Rastro — Ferramenta de rastreamento e prevenção de golpes digitais** surgiu da percepção de que golpes digitais representam um risco para pessoas com diferentes idades, experiências e níveis de conhecimento tecnológico.

O projeto foi desenvolvido considerando três públicos principais:

- **Pessoas com pouco conhecimento técnico:** podem ter dificuldade para reconhecer mensagens fraudulentas, identificar endereços falsos e compreender técnicas de engenharia social. O Rastro procura tornar esses sinais mais compreensíveis por meio de análises acompanhadas de explicações.
- **Pessoas expostas a tentativas de fraude:** podem utilizar os analisadores e a biblioteca educativa para compreender características comuns de golpes e adotar uma postura mais cautelosa antes de clicar em links, compartilhar informações ou realizar pagamentos.
- **Pessoas que já foram vítimas:** podem encontrar orientações iniciais por meio do checklist, que organiza medidas relacionadas à proteção de contas, contato com instituições financeiras, preservação de evidências e acesso a canais externos de ajuda e denúncia.

Um dos aspectos da contribuição social do Rastro está em reunir, em um único ambiente, informações que normalmente exigiriam que a vítima procurasse diferentes instituições e serviços por conta própria. Ao apresentar caminhos para registrar ocorrências, comunicar fraudes e denunciar perfis ou conteúdos em plataformas digitais, o projeto facilita o acesso a orientações e aos canais adequados para cada situação.

O benefício esperado está na possibilidade de ajudar os usuários a reconhecer sinais de risco, compreender melhor as abordagens utilizadas por criminosos e identificar medidas de prevenção e encaminhamento diante de uma fraude.

Para verificar esse benefício, o projeto poderá ser submetido a uma avaliação de usabilidade e compreensão com participantes voluntários, utilizando exclusivamente situações fictícias. A avaliação poderá considerar os seguintes indicadores:

1. **Reconhecimento de sinais suspeitos:** comparar a quantidade de características de fraude identificadas pelos participantes antes e depois de utilizarem o Rastro.
2. **Compreensão das explicações:** verificar se os participantes conseguem compreender e explicar os motivos pelos quais uma mensagem ou um link apresenta sinais de alerta.
3. **Identificação de medidas preventivas e de orientação:** apresentar situações simuladas e observar se os participantes reconhecem ações adequadas, como não compartilhar códigos, evitar pagamentos suspeitos, preservar evidências e identificar canais apropriados de ajuda e denúncia.
4. **Facilidade de utilização:** observar se os usuários conseguem acessar e utilizar as funcionalidades principais sem auxílio externo.

Os resultados dessa avaliação poderão indicar se a ferramenta está contribuindo para a compreensão dos riscos, para a identificação de medidas de proteção e para a tomada de decisões mais conscientes no ambiente digital.

O Rastro busca tornar a segurança digital mais acessível, oferecendo ferramentas de análise, conteúdos educativos e orientações práticas que auxiliam as pessoas a reconhecer situações suspeitas, agir com mais consciência e encontrar caminhos para buscar ajuda. Dessa forma, o projeto contribui para a disseminação do conhecimento sobre segurança da informação e para a construção de uma cultura de prevenção contra golpes digitais.

## 3. Como o projeto funciona?

O Rastro é uma ferramenta web de rastreamento e prevenção de golpes digitais, desenvolvida com HTML, CSS e JavaScript puro. A aplicação pode ser acessada diretamente pelo navegador, sem necessidade de instalação ou cadastro.

A interface foi desenvolvida para se adaptar a diferentes tamanhos de tela. Sua responsividade foi verificada por meio de testes realizados em dispositivos móveis, permitindo a utilização da plataforma em diferentes contextos de acesso.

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

O usuário pode selecionar situações relacionadas ao ocorrido e acompanhar um checklist de medidas recomendadas, organizado de acordo com a urgência das ações e as características da situação informada.

Entre as orientações estão ações relacionadas a:

- Contato com a instituição financeira, quando houver movimentação ou prejuízo financeiro.
- Proteção de contas e alteração de credenciais comprometidas.
- Preservação de evidências, como mensagens, comprovantes e registros.
- Registro de boletim de ocorrência.
- Denúncia de perfis, números ou conteúdos diretamente nas plataformas digitais.
- Busca por canais externos de ajuda e comunicação de ocorrências, como os disponibilizados pela Polícia Civil, Polícia Federal e serviços especializados.

A seção também reúne links para recursos de orientação e consulta, como o Registrato, do Banco Central, e o material educativo do CERT.br.

O checklist possui acompanhamento de progresso e utiliza o armazenamento local do navegador (`localStorage`) para preservar o estado das marcações.

Os canais apresentados são externos: o Rastro orienta o usuário sobre onde procurar ajuda, mas não recebe denúncias, não registra boletins de ocorrência e não encaminha relatos automaticamente às instituições ou autoridades.

## 4. Origem dos dados e funcionamento da análise

O Rastro não utiliza bases externas de inteligência contra ameaças, serviços de reputação de domínios ou consultas em tempo real para classificar os conteúdos.

As análises são realizadas por meio de regras próprias, expressões regulares e comparações de caracteres implementadas em JavaScript.

O analisador de links utiliza uma lista interna de 21 marcas para identificar possíveis semelhanças entre nomes de domínio. Essa lista é limitada e não contempla todas as marcas ou instituições existentes.

Os exemplos utilizados na aplicação são fictícios. Os domínios com terminação `.example`, assim como os nomes e valores apresentados nas histórias, são destinados à demonstração e não representam ocorrências reais.

As regras foram desenvolvidas com base em características conhecidas de golpes digitais e em referências sobre segurança da informação, identificação de phishing, vazamento de dados, estrutura de URLs e comparação de sequências de caracteres.

Os links externos disponíveis na área "Caí no golpe" são utilizados para direcionar o usuário a serviços e materiais de orientação. Eles não participam do processamento nem da classificação das mensagens e dos endereços analisados.

## 5. Limitações conhecidas

O Rastro utiliza regras próprias de análise para identificar possíveis sinais de golpes digitais em mensagens e endereços eletrônicos. Como toda solução baseada em critérios de identificação, sua capacidade de reconhecimento depende das características analisadas e das regras implementadas.

Atualmente, o analisador de links utiliza uma lista interna de 21 marcas e não realiza consultas a bases externas de reputação ou inteligência de ameaças em tempo real. Por isso, determinados domínios fraudulentos podem não apresentar sinais suficientes para serem identificados, assim como conteúdos legítimos podem eventualmente apresentar características consideradas suspeitas.

A ferramenta também não garante que um endereço ou uma mensagem classificados como de baixo risco sejam seguros. Seus resultados devem ser utilizados como apoio à análise e à tomada de decisões, e não como confirmação definitiva da legitimidade de um conteúdo.

Quanto à área de orientação, os canais de ajuda e denúncia apresentados são serviços externos, sujeitos aos procedimentos e critérios das respectivas instituições. O Rastro facilita o acesso a esses recursos, mas não realiza o registro ou o encaminhamento automático de ocorrências.

## 6. Escalabilidade e possibilidades futuras

O Rastro foi estruturado de maneira que suas funcionalidades possam receber melhorias e novas implementações.

Por ser uma aplicação web, pode ser disponibilizado por meio de um endereço eletrônico, permitindo que diferentes públicos acessem seus recursos diretamente pelo navegador, sem precisar instalar um programa.

A responsividade da interface também favorece sua utilização em computadores e dispositivos móveis, ampliando as possibilidades de acesso.

A organização das funcionalidades em áreas distintas permite que os analisadores, os conteúdos educativos e as orientações para vítimas sejam aprimorados de maneira gradual, acompanhando o surgimento de novas abordagens de fraude e necessidades dos usuários.

Entre as possibilidades de evolução estão:

- Ampliação da lista de marcas e instituições utilizadas na comparação de domínios.
- Aprimoramento das regras de identificação de mensagens e links suspeitos.
- Inclusão de novas categorias de golpes na biblioteca educativa.
- Ampliação e atualização dos canais externos de ajuda e denúncia.
- Expansão das orientações destinadas a pessoas que já foram vítimas.
- Possíveis integrações com fontes externas confiáveis de inteligência sobre ameaças, mediante avaliação técnica e de privacidade.

Essas possibilidades representam melhorias futuras e não funcionalidades atualmente disponíveis na aplicação.

## 7. Pitch do projeto

**Um clique pode ser suficiente para iniciar um golpe. Saber identificar o risco e como agir pode fazer toda a diferença.**

O Rastro nasceu para enfrentar um problema cada vez mais presente na vida dos brasileiros: a dificuldade de reconhecer fraudes digitais e encontrar orientação confiável diante delas.

É uma plataforma web gratuita que reúne três frentes em uma única experiência: **análise, educação e orientação.**

Com o Rastro, o usuário pode analisar mensagens e links suspeitos, entender como diferentes golpes funcionam por meio de exemplos educativos e acessar um checklist de orientações para situações em que já tenha sido vítima.

A plataforma também reúne caminhos para buscar ajuda e denunciar fraudes em canais externos, aproximando o usuário de instituições, autoridades e serviços que podem receber seu relato.

Seu diferencial está em conectar o momento anterior ao golpe, quando é necessário reconhecer uma ameaça, ao momento posterior, quando a vítima precisa entender o que fazer e onde procurar ajuda.

O Rastro transforma conhecimento de segurança da informação em uma experiência acessível, prática e gratuita, colocando informação e orientação ao alcance de mais pessoas.

**Porque segurança digital não deve ser um conhecimento restrito a quem entende de tecnologia. Deve ser acessível a todos.**

## 8. Uso de inteligência artificial

Durante o desenvolvimento do projeto, foi utilizada inteligência artificial como ferramenta de apoio para auxiliar na elaboração, organização e revisão de partes do código e da documentação.

As ferramentas Claude e ChatGPT foram utilizadas como apoio ao processo de desenvolvimento. As decisões sobre a proposta, as funcionalidades, a estrutura e a direção do projeto foram conduzidas pelo autor.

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
![Checklist Caí no golpe](imagens/rastro-checklist-2.png)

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