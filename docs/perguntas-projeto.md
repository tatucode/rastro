# Entendimento do projeto: Rastro

**Ferramenta de rastreamento e prevenção de golpes digitais.**

[Voltar à apresentação do projeto](../README.md)

## 1. O que motivou você a fazer esse projeto?

O Rastro surgiu da percepção de que golpes digitais representam um risco para pessoas com diferentes idades, experiências e níveis de conhecimento tecnológico.

Mensagens fraudulentas, links falsos, tentativas de roubo de dados e abordagens que exploram a confiança das pessoas são exemplos de situações que podem causar prejuízos financeiros e comprometer informações pessoais. [B1] [B4]

Além da exposição a essas ameaças, muitas pessoas encontram dificuldades para reconhecer sinais de fraude e, quando são vítimas, nem sempre sabem quais medidas tomar ou onde procurar ajuda. [B2]

Diante desse cenário, surgiu a proposta de desenvolver uma plataforma acessível que reúna recursos de análise, educação e orientação. O objetivo é facilitar o reconhecimento de possíveis golpes, explicar como essas abordagens funcionam e apresentar caminhos para quem precisa agir após uma fraude.

A escolha desse problema também está relacionada à importância da educação em segurança da informação como instrumento de prevenção. Compreender como criminosos utilizam engenharia social, mensagens falsas e páginas fraudulentas permite que as pessoas desenvolvam uma postura mais consciente diante de situações suspeitas. [B1] [B5]

O Rastro procura transformar esse conhecimento em uma experiência prática, aproximando informações sobre segurança digital do cotidiano das pessoas.

## 2. Qual é o impacto social do projeto?

O Rastro busca contribuir para a prevenção de golpes digitais, a educação em segurança da informação e a orientação de pessoas que já foram vítimas de fraudes.

O projeto foi desenvolvido considerando três públicos principais:

- **Pessoas com pouco conhecimento técnico:** podem ter dificuldade para reconhecer mensagens fraudulentas, identificar endereços falsos e compreender técnicas de engenharia social. O Rastro procura tornar esses sinais mais compreensíveis por meio de análises acompanhadas de explicações.
- **Pessoas expostas a tentativas de fraude:** podem utilizar os analisadores e a biblioteca educativa para compreender características comuns de golpes e adotar uma postura mais cautelosa antes de clicar em links, compartilhar informações ou realizar pagamentos.
- **Pessoas que já foram vítimas:** podem encontrar orientações iniciais por meio do checklist, que organiza medidas relacionadas à proteção de contas, contato com instituições financeiras, preservação de evidências e acesso a canais externos de ajuda e denúncia. [B2] [B3]

Um dos aspectos da contribuição social do Rastro está em reunir, em um único ambiente, informações que normalmente exigiriam que a vítima procurasse diferentes instituições e serviços por conta própria. Ao apresentar caminhos para registrar ocorrências, comunicar fraudes e denunciar perfis ou conteúdos em plataformas digitais, o projeto facilita o acesso a orientações e aos canais adequados para cada situação. [B2] [B5]

O benefício esperado está na possibilidade de ajudar os usuários a reconhecer sinais de risco, compreender melhor as abordagens utilizadas por criminosos e identificar medidas de prevenção e encaminhamento diante de uma fraude.

Para verificar esse benefício, o projeto poderá ser submetido a uma avaliação de usabilidade e compreensão com participantes voluntários, utilizando exclusivamente situações fictícias. A avaliação poderá considerar os seguintes indicadores:

1. **Reconhecimento de sinais suspeitos:** comparar a quantidade de características de fraude identificadas pelos participantes antes e depois de utilizarem o Rastro.
2. **Compreensão das explicações:** verificar se os participantes conseguem compreender e explicar os motivos pelos quais uma mensagem ou um link apresenta sinais de alerta.
3. **Identificação de medidas preventivas e de orientação:** apresentar situações simuladas e observar se os participantes reconhecem ações adequadas, como não compartilhar códigos, evitar pagamentos suspeitos, preservar evidências e identificar canais apropriados de ajuda e denúncia.
4. **Facilidade de utilização:** observar se os usuários conseguem acessar e utilizar as funcionalidades principais sem auxílio externo.

Os resultados dessa avaliação poderão indicar se a ferramenta está contribuindo para a compreensão dos riscos, para a identificação de medidas de proteção e para a tomada de decisões mais conscientes no ambiente digital.

O Rastro busca tornar a segurança digital mais acessível, oferecendo ferramentas de análise, conteúdos educativos e orientações práticas que auxiliam as pessoas a reconhecer situações suspeitas, agir com mais consciência e encontrar caminhos para buscar ajuda. Dessa forma, o projeto contribui para a disseminação do conhecimento sobre segurança da informação e para a construção de uma cultura de prevenção contra golpes digitais.

## 3. Como o seu projeto funciona?

O Rastro é uma aplicação web de rastreamento e prevenção de golpes digitais, desenvolvida com HTML, CSS e JavaScript puro. A aplicação pode ser acessada diretamente pelo navegador, sem necessidade de instalação ou cadastro.

Sua interface foi desenvolvida para se adaptar a diferentes tamanhos de tela, permitindo a utilização em computadores e dispositivos móveis. A aplicação também possui alternância entre tema claro e escuro.

O projeto reúne três frentes principais: análise de mensagens e links, educação sobre modalidades de fraude e orientação para pessoas que já foram vítimas.

### 3.1. Analisador de mensagens

O usuário pode inserir uma mensagem suspeita para que o Rastro procure características frequentemente presentes em tentativas de golpe.

São utilizadas regras próprias e expressões regulares para identificar indicadores como:

- Solicitações de senhas, códigos de verificação ou informações pessoais.
- Pedidos de transferências e pagamentos.
- Linguagem de urgência ou pressão psicológica.
- Mensagens que simulam centrais de atendimento e instituições.
- Tentativas de induzir o usuário a fornecer dados sensíveis.

Após o processamento, o analisador apresenta uma classificação de risco, alto, médio ou baixo, acompanhada de explicações sobre os sinais identificados. [B1]

### 3.2. Analisador de links

O analisador de links verifica características estruturais de endereços eletrônicos que podem estar associadas a tentativas de fraude ou imitação de serviços legítimos. [B1]

Entre as verificações realizadas estão:

- Semelhanças entre domínios e nomes de marcas.
- Possíveis erros de digitação e troca de caracteres.
- Presença de caracteres Unicode que podem imitar letras convencionais. [B6]
- Utilização de encurtadores de links.
- Subdomínios, hífens e terminações de domínio.
- Palavras e estruturas consideradas suspeitas.

Para comparar nomes de domínio, o analisador utiliza a distância de Levenshtein e considera também transposições de caracteres, como a troca de posição entre letras vizinhas. [B9.1] [B9.2]

A aplicação utiliza a biblioteca `tldts`, incluída localmente em `js/vendor/tldts.umd.min.js`, para interpretar a estrutura dos domínios com base na Public Suffix List.

O analisador também utiliza uma lista interna e curada de marcas e domínios oficiais conhecidos para auxiliar na identificação de possíveis imitações. Essa lista pode ser ampliada conforme a evolução do projeto.

A classificação apresentada é baseada nos critérios implementados e não representa confirmação definitiva de que um endereço eletrônico seja fraudulento ou legítimo.

### 3.3. Área educativa: Golpes

A seção Golpes apresenta quatro histórias fictícias que simulam situações comuns de fraude digital:

1. **Falsa central bancária:** uma tentativa de enganar a vítima por meio de uma falsa comunicação de instituição financeira.
2. **Falsa emergência familiar:** um criminoso se passa por um familiar ou conhecido para solicitar dinheiro.
3. **Golpe relacionado a vazamento de dados:** informações pessoais são utilizadas para tornar uma abordagem fraudulenta mais convincente. [B4]
4. **Falsa taxa de entrega:** a vítima recebe uma comunicação sobre uma suposta taxa ou problema na entrega de uma encomenda.

Cada exemplo apresenta a situação, os sinais de alerta, a explicação de como o golpe funciona, formas de prevenção e orientações sobre o que fazer caso a pessoa já tenha sido vítima.

Os cenários, nomes e dados utilizados são fictícios e têm finalidade exclusivamente educativa. Não representam pessoas reais ou ocorrências efetivamente registradas.

### 3.4. Área "Caí no golpe"

Essa área foi desenvolvida para orientar pessoas que já sofreram algum tipo de fraude.

O usuário pode selecionar situações relacionadas ao ocorrido e acompanhar um checklist de medidas recomendadas, organizado de acordo com a urgência das ações e as características da situação informada. [B2]

Entre as orientações estão ações relacionadas a:

- Contato com a instituição financeira, quando houver movimentação ou prejuízo financeiro. [B3]
- Proteção de contas e alteração de credenciais comprometidas.
- Preservação de evidências, como mensagens, comprovantes e registros.
- Registro de boletim de ocorrência.
- Denúncia de perfis, números ou conteúdos diretamente nas plataformas digitais.
- Busca por canais externos de ajuda e comunicação de ocorrências. [B2] [B5]

A seção também reúne links para recursos externos de orientação e consulta, como serviços da Polícia Civil, Polícia Federal, Banco Central e CERT.br.

O checklist possui acompanhamento de progresso e utiliza o armazenamento local do navegador (`localStorage`) para preservar o estado das marcações. O usuário também pode reiniciar o preenchimento por meio de uma opção com confirmação.

Os canais apresentados são externos: o Rastro orienta o usuário sobre onde procurar ajuda, mas não recebe denúncias, não registra boletins de ocorrência e não encaminha relatos automaticamente às instituições ou autoridades.

### 3.5. Tecnologias e métodos utilizados

O projeto foi desenvolvido utilizando:

- **HTML5:** estruturação das páginas.
- **CSS3:** estilização, responsividade e temas.
- **JavaScript:** lógica de análise e interatividade.
- **Expressões regulares:** identificação de padrões em mensagens.
- **Unicode:** verificações relacionadas a caracteres potencialmente confundíveis. [B6]
- **Levenshtein:** comparação aproximada entre nomes de domínio. [B9.1]
- **tldts:** interpretação de domínios e subdomínios com base na Public Suffix List.
- **LocalStorage:** persistência local do progresso do checklist.
- **Node.js:** execução dos testes automatizados.
- **GitHub Actions:** automação da execução dos testes.

O Rastro não possui backend próprio. O processamento das mensagens e dos links ocorre diretamente no navegador, sem envio do conteúdo analisado para servidores externos.

### 3.6. Testes e verificação

O projeto possui testes automatizados para verificar o comportamento dos analisadores de mensagens e links, executados localmente com Node.js e também por meio do GitHub Actions.

O percurso principal da aplicação foi verificado na versão publicada, incluindo navegação, utilização das funcionalidades e interação com o checklist em computadores e dispositivos móveis.

Para executar a suíte de testes automatizados, é necessário ter o **Node.js 18 ou superior**, devido ao uso do executor de testes nativo `node:test`.

Com a versão compatível instalada, execute na raiz do projeto:

```bash
node --test tests/*.test.cjs
```

**Observação:** essa exigência se aplica à execução dos testes automatizados. A aplicação web pode ser utilizada diretamente no navegador, sem a necessidade de instalar o Node.js.

### 3.7. Origem dos dados e limitações

O Rastro não utiliza bases externas de inteligência contra ameaças, serviços de reputação de domínios ou consultas em tempo real para classificar os conteúdos.

As análises são realizadas por meio de regras próprias, expressões regulares e comparações de caracteres implementadas em JavaScript.

O analisador de links utiliza uma lista interna e curada de marcas e domínios oficiais conhecidos para identificar possíveis tentativas de imitação. Essa lista pode ser ampliada conforme a evolução do projeto.

A identificação é baseada em regras heurísticas, análise de similaridade entre nomes de domínio e reconhecimento de domínios cadastrados. Por isso, o mecanismo pode não identificar marcas ainda não incluídas na base, além de apresentar falsos positivos ou negativos.

O reconhecimento de um domínio oficial na base não garante que todo o conteúdo hospedado nele seja seguro. O analisador não utiliza inteligência de ameaças em tempo real nem consulta serviços externos de reputação de URLs.

Os exemplos utilizados na aplicação são fictícios. Os domínios com terminação `.example`, assim como os nomes e valores apresentados nas histórias, são destinados à demonstração e não representam ocorrências reais.

A ferramenta não garante que um endereço ou uma mensagem classificados como de baixo risco sejam seguros. Determinados domínios fraudulentos podem não apresentar sinais suficientes para serem identificados, assim como conteúdos legítimos podem eventualmente apresentar características consideradas suspeitas.

As regras foram desenvolvidas considerando características conhecidas de golpes digitais e referências sobre segurança da informação, identificação de phishing, vazamento de dados, estrutura de URLs, Unicode e comparação de sequências de caracteres, relacionadas na bibliografia deste documento. [B1] [B4] [B6] [B7] [B8] [B9.1] [B9.2]

### 3.8. Escalabilidade e possibilidades futuras

Por ser uma aplicação web, o Rastro pode ser disponibilizado por meio de um endereço eletrônico, permitindo que diferentes públicos acessem seus recursos diretamente pelo navegador, sem precisar instalar um programa.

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

## 4. Faça o pitch do seu projeto

**Um golpe digital pode começar com uma mensagem, terminar em um prejuízo financeiro e deixar uma vítima sem saber a quem recorrer. A fraude acontece na tela, mas suas consequências chegam à vida real.**

A expansão das atividades digitais também ampliou os desafios da Segurança Pública. Fraudes eletrônicas, falsas centrais de atendimento, páginas fraudulentas, roubo de informações pessoais e golpes que exploram a confiança das pessoas fazem parte de uma realidade que afeta cidadãos, famílias e instituições.

Além do prejuízo financeiro, essas práticas podem comprometer dados pessoais, provocar danos emocionais e dificultar a recuperação das vítimas. Muitas pessoas não conseguem identificar uma tentativa de fraude antes de serem enganadas e, depois do ocorrido, encontram dificuldades para saber quais medidas tomar ou onde procurar ajuda.

Foi diante desse cenário que nasceu o **Rastro**.

Uma plataforma web gratuita que utiliza conhecimentos de segurança da informação para contribuir com a prevenção de golpes digitais, a conscientização da população e a orientação de pessoas expostas a fraudes.

O Rastro atua em três frentes complementares:

**Análise:** permite examinar mensagens e links suspeitos, identificando características associadas a tentativas de fraude, como imitação de domínios, solicitações de informações sensíveis e abordagens que utilizam urgência ou pressão psicológica. Dessa forma, auxilia o cidadão a reconhecer sinais de alerta antes de tomar decisões que possam comprometer sua segurança.

**Educação:** apresenta situações fictícias inspiradas em modalidades comuns de golpes digitais, demonstrando como criminosos utilizam engenharia social e diferentes estratégias para enganar suas vítimas. O objetivo é ampliar o conhecimento da população e fortalecer a capacidade de prevenção.

**Orientação:** oferece um checklist interativo para pessoas que já foram vítimas, organizando medidas importantes, como proteger contas, preservar evidências, procurar instituições financeiras e identificar canais externos de ajuda e denúncia.

Com essas iniciativas, o Rastro procura contribuir para enfrentar três problemas importantes: a dificuldade de reconhecer fraudes antes que aconteçam, a falta de informação sobre como se proteger e a desorientação enfrentada por muitas vítimas após um golpe.

Seu diferencial está em conectar prevenção, educação e orientação em um único ambiente. Em vez de atuar somente quando uma ameaça é identificada, o projeto considera diferentes momentos da experiência do cidadão: antes de cair em um golpe, ao se deparar com uma situação suspeita e depois de sofrer uma fraude.

O Rastro não substitui o trabalho das autoridades, não realiza investigações e não registra denúncias diretamente. Sua contribuição está em fortalecer a prevenção, facilitar o acesso à informação e orientar o cidadão a procurar os canais adequados quando necessário.

**Segurança Pública também se constrói com prevenção, informação e cidadãos mais preparados para reconhecer ameaças.**

**Rastro. Segurança digital começa com informação.**

### Demonstração visual do projeto

As capturas de tela abaixo complementam o pitch e apresentam as principais áreas da aplicação.

#### Página inicial

Apresentação do projeto e acesso às principais funcionalidades.

![Página inicial do Rastro](imagens/rastro-inicio.png)
![Página inicial do Rastro](imagens/rastro-inicio-2.png)


#### Analisador de mensagens

Identificação de características suspeitas em mensagens.

![Analisador de mensagens do Rastro](imagens/rastro-analisador-msg.png)

#### Analisador de links

Verificação de características estruturais e possíveis imitações de domínios.

![Analisador de links do Rastro](imagens/rastro-analisador-link.png)

#### Área de orientação para vítimas

Checklist de medidas de orientação e proteção.

![Checklist do Rastro](imagens/rastro-checklist.png)

![Continuação do checklist do Rastro](imagens/rastro-checklist-2.png)

#### Biblioteca educativa

Exemplos fictícios de diferentes modalidades de fraude digital.

![Biblioteca educativa de golpes](imagens/rastro-golpes.png)

## Uso de inteligência artificial

Durante o desenvolvimento do projeto, foi utilizada inteligência artificial como ferramenta de apoio para auxiliar na elaboração, organização e revisão de partes do código e da documentação.

As ferramentas Claude e ChatGPT foram utilizadas como apoio ao processo de desenvolvimento. As decisões sobre a proposta, as funcionalidades, a estrutura e a direção do projeto foram conduzidas pelo autor.

A inteligência artificial foi utilizada como recurso auxiliar, não como integrante da equipe ou autora independente do projeto.

## Bibliografia

As referências abaixo fundamentam conceitos, orientações e técnicas relacionadas à prevenção de golpes digitais, segurança da informação, análise de endereços eletrônicos e comparação de caracteres.

### B1: CERT.br. Phishing e Outros Golpes

- **Autor ou instituição:** Centro de Estudos, Resposta e Tratamento de Incidentes de Segurança no Brasil (CERT.br).
- **Publicação:** Cartilha de Segurança para Internet, fascículo Phishing e Outros Golpes.
- **Link:** https://cartilha.cert.br/fasciculos/#phishing-e-outros-golpes
- **Data de acesso registrada:** 19/12/2026.
- **Informação utilizada:** conceitos e características de phishing e abordagens fraudulentas.
- **Onde foi utilizada:** motivação do projeto, analisador de mensagens, biblioteca educativa e orientações preventivas.

### B2: CERT.br. Golpes: Caiu? Veja o que Fazer

- **Autor ou instituição:** Centro de Estudos, Resposta e Tratamento de Incidentes de Segurança no Brasil (CERT.br).
- **Publicação:** Maio de 2026.
- **Link:** https://cartilha.cert.br/fasciculos/#golpes-o-que-fazer
- **Data de acesso registrada:** 19/12/2026.
- **Informação utilizada:** orientações gerais para pessoas que sofreram golpes digitais e medidas que podem ser adotadas após uma fraude.
- **Onde foi utilizada:** área "Caí no golpe" e resposta sobre impacto social.

### B3: Banco Central do Brasil. O que é e como funciona o Mecanismo Especial de Devolução (MED)?

- **Autor ou instituição:** Banco Central do Brasil.
- **Link:** https://www.bcb.gov.br/meubc/faqs/p/o-que-e-e-como-funciona-o-mecanismo-especial-de-devolucao-med
- **Data de acesso registrada:** 19/12/2026.
- **Informação utilizada:** orientação relacionada ao Mecanismo Especial de Devolução e aos procedimentos aplicáveis a situações envolvendo fraudes no Pix.
- **Onde foi utilizada:** orientações da área "Caí no golpe".

### B4: CERT.br. Vazamento de Dados

- **Autor ou instituição:** Centro de Estudos, Resposta e Tratamento de Incidentes de Segurança no Brasil (CERT.br).
- **Link:** https://cartilha.cert.br/fasciculos/#vazamento-de-dados
- **Data de acesso registrada:** 19/12/2026.
- **Informação utilizada:** conceitos e riscos associados à exposição de informações pessoais.
- **Onde foi utilizada:** motivação do projeto e exemplo educativo relacionado a vazamento de dados.

### B5: CERT.br. Cartilha de Segurança para Internet

- **Autor ou instituição:** Centro de Estudos, Resposta e Tratamento de Incidentes de Segurança no Brasil (CERT.br).
- **Link:** https://cartilha.cert.br/
- **Data de acesso registrada:** 19/12/2026.
- **Informação utilizada:** orientações gerais de segurança na internet e prevenção de riscos digitais.
- **Onde foi utilizada:** fundamentação das orientações preventivas e educativas apresentadas na aplicação.

### B6: Unicode Consortium. Unicode Technical Standard #39: Unicode Security Mechanisms

- **Autor ou instituição:** Unicode Consortium.
- **Link:** https://www.unicode.org/reports/tr39/
- **Data de acesso:** 19/12/2026.
- **Informação utilizada:** mecanismos de segurança relacionados a caracteres Unicode visualmente confundíveis.
- **Onde foi utilizada:** explicação das verificações de caracteres potencialmente confundíveis no analisador de links.

### B7: IETF. RFC 3492: Punycode: A Bootstring encoding of Unicode for Internationalized Domain Names in Applications (IDNA)

- **Autor ou instituição:** Internet Engineering Task Force (IETF).
- **Publicação:** Março de 2003.
- **Link:** https://www.rfc-editor.org/rfc/rfc3492
- **Data de acesso:** 19/12/2026.
- **Informação utilizada:** referência técnica sobre codificação de caracteres Unicode em nomes de domínio internacionalizados.
- **Onde foi utilizada:** fundamentação técnica das verificações relacionadas a nomes de domínio e caracteres Unicode.

### B8: MDN Web Docs. URL: Web API

- **Autor ou instituição:** MDN Web Docs.
- **Link:** https://developer.mozilla.org/en-US/docs/Web/API/URL
- **Data de acesso:** 19/12/2026.
- **Informação utilizada:** referência técnica sobre a interface URL e a interpretação de componentes de endereços eletrônicos.
- **Onde foi utilizada:** fundamentação da análise estrutural de URLs.

### B9: Referências acadêmicas sobre comparação de sequências e correção de erros de digitação

#### B9.1: Levenshtein, Vladimir I. Binary codes capable of correcting deletions, insertions, and reversals.

- **Autor:** Vladimir I. Levenshtein.
- **Publicação:** Soviet Physics Doklady, v. 10, n. 8, 1966.
- **Informação utilizada:** fundamento matemático da distância de Levenshtein, utilizada para comparar sequências de caracteres.
- **Onde foi utilizada:** explicação da comparação aproximada de nomes de domínio no analisador de links.

#### B9.2: Damerau, Fred J. A technique for computer detection and correction of spelling errors.

- **Autor:** Fred J. Damerau.
- **Publicação:** Communications of the ACM, v. 7, n. 3, 1964.
- **Informação utilizada:** referência sobre identificação e correção de erros de digitação, incluindo transposições de caracteres.
- **Onde foi utilizada:** fundamentação da verificação de transposições de caracteres no analisador de links.

---

**Rastro: Ferramenta de rastreamento e prevenção de golpes digitais.**