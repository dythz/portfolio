# Como editar o site

Os projetos ficam em `meus-projetos.js`, na pasta principal do site. O resto (textos da página, preços, sobre) fica em `assets/js/content.js`.

## Projetos
Abra `meus-projetos.js` no Bloco de Notas ou no VS Code. As instruções estão no topo do arquivo. Em resumo:
1. Cada projeto começa com `=== nome` (letras minúsculas, números e hífen). A ordem do arquivo é a ordem do site: o primeiro é o mais novo e ganha o selo New.
2. Mude o que vem depois dos dois-pontos: `title`, `artist`, `year`, `type`, `video`, `no vfx`, `cover`, `post`.
3. Escreva os textos embaixo de `[The brief]`, `[What I did]` e `[The result]`. Pode ter vários parágrafos, com uma linha em branco entre eles.
4. O que ficar vazio não aparece no site.
5. Para o menu de qualidade do vídeo, troque `video:` por uma linha para cada versão: `video 4K:`, `video 1080p:`, `video 720p:`.
6. Não use o acento grave (a tecla do lado do 1).
7. Salve e atualize a página (F5).

## Antes e depois
Em `beforeAfter`, escolha os 3 projetos (`project` é o `id`) e coloque os links de uma imagem do mesmo quadro sem VFX (`beforeImg`) e com VFX (`afterImg`).

## Preços
Em `pricing.packages`, troque nomes, itens e `price` (ex.: `'$300'`). Vazio aparece como `$ —`.

## Ferramentas e Sobre
`tools`: a lista de apps (sigla, nome, cor). Depois de ajustar, mude `toolsAreExample` para `false`.
`about`: foto (`photo`, link de imagem) e os parágrafos em `text`.

## Antes de publicar
Mude `showPlaceholderTags` para `false`: isso esconde as marcas amarelas de "falta conteúdo".

## Ver no computador
Abra a pasta e rode `python3 -m http.server`, depois entre em http://localhost:8000.
Para publicar no GitHub Pages: Settings > Pages > Deploy from a branch > `main` / raiz.

## Arquivos
- `index.html`: estrutura da página
- `assets/css/site.css`: cores e fontes ficam no topo, em `:root`. O fundo do site é branco (`--bg`) com o degradê verde por cima (`.aurora`, feito em `pricing()` no site.js), o texto é `--text`, e as cores de Natal ficam nos detalhes
- `assets/js/site.js`: animações, player, carrossel, antes/depois
- `preview/`: a página das 3 variações de cada parte

## Frase grande e passos (content.js)
- `manifesto`: a frase gigante depois do carrossel. `hot` é a parte em vermelho, em itálico, com o risco embaixo.
- `services`: a lista de serviços (cada linha abre uma DM no Instagram). Pode mudar o nome e a frase de cada um.
- A lente "raw plate" no portfólio usa o `beforeImg` do projeto em `beforeAfter` quando você mandar; até lá mostra a versão sem cor do quadro.
