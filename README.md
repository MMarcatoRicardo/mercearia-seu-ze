# Mercearia do Seu Zé

Presença digital de uma mercearia de 40 anos no Centro de Curitiba: estudo de caso e site, feitos para o público jovem do bairro achar a loja no celular.

![Calçada do Centro: com a mercearia no Google, o celular de quem passa mostra a loja e alguns entram](docs/screenshots/calcada.gif)

[![Demo online](https://img.shields.io/badge/demo-online-2f5d46?style=for-the-badge)](https://mmarcatoricardo.github.io/mercearia-seu-ze/)
[![Site da mercearia](https://img.shields.io/badge/site-da%20mercearia-0e0d0b?style=for-the-badge)](https://mmarcatoricardo.github.io/mercearia-seu-ze/mercearia/)

## O caso

A Mercearia do Seu Zé fica a dois passos do Calçadão da XV. A clientela fiel envelheceu junto com o bairro, e os jovens
que se mudaram para o Centro passam pela porta olhando o celular, onde a mercearia não existe. O neto, Lucas, convenceu o
avô a ter um site com duas condições: **não custar uma fortuna** e ser feito por **gente séria, com currículo**.

O objetivo não é virar loja virtual. É ser um cartão de visitas que responde, no celular, às três perguntas de quem vai
sair de casa: **onde fica, se está aberta agora e como falar com alguém**.

> A mercearia, o endereço exato, os telefones e as redes são fictícios, criados para o estudo de caso proposto na disciplina.
> No site, os botões de WhatsApp, telefone e redes abrem um aviso em vez de chamar um número de verdade.

## O que tem aqui

**Estudo de caso** (página inicial), cada parte num formato da própria mercearia:

- **A calçada:** a fachada num sobrado do Centro, com calçada de petit-pavé com o pinhão. Uma chave liga "a mercearia no Google":
  o celular dos pedestres mostra a loja, alguns voltam e entram, e o placar conta quem passou direto e quem entrou.
- **O pedido:** a página do caderninho do Seu Zé, com as condições do avô e a lista do neto, cada item ligado à resposta.
- **No celular:** o site real dentro de um aparelho. Quatro perguntas ("Onde fica?", "Está aberta agora?", "Como falo com eles?",
  "O que tem de bom?") rolam a tela até a resposta e marcam o ponto com um círculo de caneta.
- **A conta:** as decisões técnicas impressas num cupom de balcão. Total: R$ 0,00 por mês.
- **Quem fez:** as fichas da equipe e os quatro pull requests do projeto.

**Site da mercearia** (`mercearia/`), como a equipe entregou, com acabamento:

- Página inicial com as três respostas logo abaixo da foto, selo **"Aberto · fecha às 19h"** calculado pelo relógio do aparelho,
  promoções da semana, mapa e horário com o dia de hoje destacado.
- **Catálogo** com 24 produtos, busca e filtro por categoria, cada um com a própria foto.
- **Nossa história**, com linha do tempo.

**Página 404 com jogo:** a balança do Seu Zé marca 404 g. Com espaço ou toque, chega um pedido do caderninho ("350 g de salame"),
o ponteiro vai e volta, e você trava no peso. Acertando, o ponteiro acelera; três erros encerram o expediente. O recorde fica no navegador.

## Telas

| Estudo de caso | No celular |
|---|---|
| ![Capa do estudo de caso](docs/screenshots/capa.webp) | ![Capa no celular](docs/screenshots/celular-capa.webp) |

| O pedido | No celular: "Está aberta agora?" |
|---|---|
| ![Caderninho com o pedido do Seu Zé](docs/screenshots/o-pedido.webp) | ![Celular com o selo de aberto marcado](docs/screenshots/no-celular.webp) |

| A conta | Página 404 |
|---|---|
| ![Cupom com as decisões e o total de R$ 0,00](docs/screenshots/a-conta.webp) | ![Balança do jogo da 404](docs/screenshots/404-balanca.webp) |

| Site: início | Site: catálogo |
|---|---|
| ![Página inicial do site da mercearia](docs/screenshots/site-inicio.webp) | ![Catálogo com busca e filtro](docs/screenshots/site-catalogo.webp) |

## Decisões

| Decisão | Motivo |
|---|---|
| Site estático (HTML, CSS e JavaScript puros), sem framework, servidor ou banco | Hospedagem gratuita no GitHub Pages e manutenção simples, como o Seu Zé pediu |
| Endereço, horário e contato numa barra logo abaixo da foto | São as três coisas que o cliente procura antes de sair de casa, e aparecem no primeiro movimento de tela |
| "Aberto agora" calculado no navegador | Responde na hora, sem sistema por trás |
| WhatsApp com mensagem pronta no lugar de um sistema de pedidos | Leva a visita para uma conversa real com a loja |
| Catálogo com busca e filtro, e promoções numa lista simples | O Lucas troca as promoções toda semana sem precisar de painel |
| Visual editorial escuro e quente, com serifa e dourado | Passa tradição e cuidado, e atrai o público jovem acostumado com marcas de estética forte |
| HTML semântico e textos com "Centro de Curitiba" e "produtos coloniais" | Ajuda o Google a ligar a página às buscas do público, que é o objetivo principal |
| Estudo de caso com a linguagem da mercearia (caderninho, cupom, fichário) | Quem chega pelo portfólio entende o problema antes de ver o site |

## Antes e depois do portfólio

O site foi entregue em 14/09/2026 no repositório `DESIGN_PROFISSIONAL`. Em dezembro ele ganhou:

- o **estudo de caso** na página inicial, e o site passou para `mercearia/`, com o histórico de cada arquivo preservado;
- **fotos coerentes:** a foto do topo era de uma cafeteria espanhola e 13 produtos usavam a foto de outro produto ("Ovos caipiras" mostrava
  legumes). Agora cada produto tem a própria foto, livre, do Wikimedia Commons;
- **contatos que não chamam ninguém:** o número fictício do WhatsApp podia ser de alguém real;
- fontes servidas pelo próprio site, fotos em WebP, Open Graph, página 404 com jogo e um botão de volta ao estudo de caso em todas as páginas.

## Stack

HTML5 · CSS (grid, variáveis, `clip-path`, máscara) · JavaScript puro · Canvas (cena da calçada) · SVG (balança da 404) ·
`<dialog>` · `localStorage` · fontes servidas pelo próprio site · GitHub Pages. Sem framework e sem build.

## Como rodar

```bash
git clone https://github.com/MMarcatoRicardo/mercearia-seu-ze.git
cd mercearia-seu-ze
python -m http.server 8000
```

Abra `http://localhost:8000/`. As páginas também abrem direto do arquivo, mas a 404 usa caminhos do GitHub Pages
(`/mercearia-seu-ze/...`) e só fica completa publicada.

## Estrutura

```
mercearia-seu-ze/
├── index.html            # estudo de caso
├── 404.html              # página não encontrada, com o jogo da balança
├── caso/                 # estilos, cena da calçada, abas do celular, jogo da 404, prints usados no caso
├── mercearia/            # o site da mercearia
│   ├── index.html        # início: as três respostas, promoções, mapa e horário
│   ├── produtos.html     # catálogo com busca e filtro
│   ├── sobre.html        # história e linha do tempo
│   ├── css/  js/  assets/img/
├── fontes/               # Cormorant Garamond, Manrope e Caveat (SIL OFL)
└── docs/                 # diretrizes de design, sistema visual e prints do README
```

## Contexto

Projeto em equipe da disciplina **Design Profissional**, Prof. Sedenilso Antonio Machado, Engenharia de Software,
Universidade Positivo, 2º período, setembro de 2026. O enunciado pedia a página, o versionamento no GitHub e um README
com a justificativa da solução e o mini-currículo de cada integrante.

## Equipe e mini-currículos

Conforme pedido pelo Seu Zé e pelo Lucas, os perfis dos desenvolvedores responsáveis pela solução.

### Daniel Ribeiro da Costa

- **Formação:** Engenharia de Software, 2º período, Universidade Positivo (Curitiba/PR).
- **Competências técnicas:** HTML5 semântico, CSS3 (layout responsivo com Flexbox e Grid), JavaScript, lógica de programação, Git e GitHub (branches, commits, pull requests), deploy de páginas estáticas (Vercel / GitHub Pages).
- **Perfis:** [GitHub (Dev-daniel-01)](https://github.com/Dev-daniel-01) · [Portfólio](https://profile-hazel-zeta.vercel.app/)
- **Motivação:** "Sou um programador júnior apaixonado por tecnologia e inovação. Já publiquei dezenas de projetos pessoais no GitHub e sei entregar páginas que funcionam bem no celular — exatamente o que os clientes jovens do Seu Zé usam para encontrar a mercearia. Quero que a estrutura HTML deste site seja tão organizada quanto as prateleiras da loja."

### Lucas Markovicz Costa

- **Formação:** Engenharia de Software, 2º período, Universidade Positivo (Curitiba/PR).
- **Competências técnicas:** HTML5, CSS3 (design responsivo, variáveis CSS, acessibilidade), JavaScript (manipulação do DOM), lógica de programação, Git e GitHub (fluxo de trabalho colaborativo com pull requests).
- **Perfis:** [GitHub (Lucasmkz)](https://github.com/Lucasmkz)
- **Motivação:** "Cresci vendo o comércio de bairro perder espaço por não estar na internet. Meu foco neste projeto é a experiência visual e a interatividade: um site bonito, rápido e fácil de usar no celular, que mostre ao público jovem que tradição e modernidade cabem na mesma vitrine."

### Ricardo Medeiros Marcato

- **Formação:** Engenharia de Software, 2º período, Universidade Positivo (Curitiba/PR).
- **Competências técnicas:** HTML5, CSS3, JavaScript, Git e GitHub (organização de repositórios, revisão de pull requests), Python, SQL e PostgreSQL, análise de dados e BI, engenharia de dados.
- **Perfis:** [GitHub (MMarcatoRicardo)](https://github.com/MMarcatoRicardo)
- **Motivação:** "Atuo como analista de dados e gosto de construir soluções orientadas a resultado. Para o Seu Zé, isso significa uma página que responde às três perguntas que todo cliente faz antes de sair de casa — onde fica, que horas abre e como falo com vocês — e que pode ser medida e melhorada depois. Fico responsável pela organização do repositório, documentação e páginas complementares."

### Fluxo de trabalho no Git

Cada integrante entregou a sua parte numa branch própria, e tudo entrou na `main` por pull request em 14/09/2026:

| PR | Integrante | Branch | O que entrou |
|---|---|---|---|
| #1 | Daniel Ribeiro da Costa | `feat/estrutura-html` | `index.html` |
| #2 | Lucas Markovicz Costa | `feat/estilos-e-scripts` | `css/style.css`, `js/script.js` |
| #3 | Ricardo Medeiros Marcato | `feat/paginas-e-docs` | `produtos.html`, `sobre.html`, `README.md`, `docs/` |
| #4 | Ricardo Medeiros Marcato | `feat/estrutura-html` | fotos e logo |

Mensagens de commit em [Conventional Commits](https://www.conventionalcommits.org/pt-br/). O estudo de caso e o acabamento
para o portfólio (dezembro de 2026) foram feitos pelo Ricardo.

## Créditos

**Fotos do Wikimedia Commons** (em WebP, redimensionadas):

| Arquivo | Original | Autor | Licença |
|---|---|---|---|
| `hero.webp` | [Recreación antiguo almacén.jpg](https://commons.wikimedia.org/wiki/File:Recreaci%C3%B3n_antiguo_almac%C3%A9n.jpg) | MuseoFCR | CC0 |
| `fachada.webp` | [Grocery Storefront - panoramio.jpg](https://commons.wikimedia.org/wiki/File:Grocery_Storefront_-_panoramio.jpg) | agracier | CC BY-SA 3.0 |
| `cuca.webp` | [Apple crumb cake - Apfelstreuselkuchen being prepared.png](https://commons.wikimedia.org/wiki/File:Apple_crumb_cake_-_Apfelstreuselkuchen_being_prepared.png) | WhatamIdoing | CC BY-SA 4.0 |
| `queijo-minas.webp` | [Queijo Minas Frescal.JPG](https://commons.wikimedia.org/wiki/File:Queijo_Minas_Frescal.JPG) | Hellkt (Wikipédia alemã) | Domínio público |
| `linguica.webp` | [Linguiças e carnes sendo defumadas.jpg](https://commons.wikimedia.org/wiki/File:Lingui%C3%A7as_e_carnes_sendo_defumadas.jpg) | Simplus Menegati | CC BY-SA 4.0 |
| `broa.webp` | [Cornbread 2.jpg](https://commons.wikimedia.org/wiki/File:Cornbread_2.jpg) | EvanProdromou | CC BY 4.0 |
| `vinho.webp` | [Bor palackban.jpg](https://commons.wikimedia.org/wiki/File:Bor_palackban.jpg) | Zátonyi Sándor (ifj.) | CC BY 4.0 |
| `ovos.webp` | [Cidade de Itatiaia de Minas 9.jpg](https://commons.wikimedia.org/wiki/File:Cidade_de_Itatiaia_de_Minas_9.jpg) | Jêcampelo | CC BY-SA 4.0 |
| `feijao.webp` | [2015 1012 Preserved black beans douchi close-up.jpg](https://commons.wikimedia.org/wiki/File:2015_1012_Preserved_black_beans_douchi_close-up.jpg) | Takeaway | CC BY-SA 4.0 |
| `erva-mate.webp` | [Cocido quemado paraguayo.jpg](https://commons.wikimedia.org/wiki/File:Cocido_quemado_paraguayo.jpg) | Overkill53 | CC BY-SA 4.0 |
| `manteiga.webp` | [Butter block.JPG](https://commons.wikimedia.org/wiki/File:Butter_block.JPG) | Meanos | Domínio público |
| `geleia.webp` | [Home-made redcurrant jam - jars between pulp residue and stalks.jpg](https://commons.wikimedia.org/wiki/File:Home-made_redcurrant_jam_-_jars_between_pulp_residue_and_stalks.jpg) | Franz van Duns | CC BY-SA 4.0 |
| `massa.webp` | [Espagueti de Pasta Fresca al Huevo.jpg](https://commons.wikimedia.org/wiki/File:Espagueti_de_Pasta_Fresca_al_Huevo.jpg) | Javier Lastras | CC BY 2.0 |
| `farinha-milho.webp` | [Polenta avant cuisson.jpg](https://commons.wikimedia.org/wiki/File:Polenta_avant_cuisson.jpg) | Frédérique Voisin-Demery | CC BY 2.0 |
| `doce-de-leite.webp` | [DulceDeLeche.jpg](https://commons.wikimedia.org/wiki/File:DulceDeLeche.jpg) | audinou | CC BY 2.0 |
| `pimenta-biquinho.webp` | [Capsicum chinese Biquinho-Vermelho Košice-BotGar 20210904.jpg](https://commons.wikimedia.org/wiki/File:Capsicum_chinese_Biquinho-Vermelho_Ko%C5%A1ice-BotGar_20210904.jpg) | Zenwort | CC BY-SA 4.0 |
| `uvas.webp` | [Cabernet Franc Weinsberg 20060909.jpg](https://commons.wikimedia.org/wiki/File:Cabernet_Franc_Weinsberg_20060909.jpg) | Rosenzweig | CC BY-SA 3.0 |

As demais fotos (café, queijo colonial, salame, pão, mel, temperos, tomates, legumes, sacola, caixotes, padaria e
natureza-morta) vieram do [Unsplash](https://unsplash.com/license), na entrega original.

**Fontes:** Cormorant Garamond, Manrope e Caveat, SIL Open Font License 1.1 (licenças em `fontes/`).

A ilustração da calçada, a balança da 404 e os ícones foram desenhados em código para este projeto.

## Licença

Código sob a licença MIT (ver [LICENSE](LICENSE)). As fotos seguem a licença de cada autor, listada acima.
O conteúdo da mercearia é fictício, criado para fins educacionais.
