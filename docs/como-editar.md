# Como editar o site

Tudo que muda no site fica em um arquivo só: `assets/js/content.js`.

## Projeto novo
1. Copie um bloco de `projects` e cole **no topo da lista**. O primeiro da lista é sempre o mais recente e ganha o selo New.
2. Preencha `title`, `artist`, `year`, `services`.
3. `video`: cole o link de compartilhamento do Dropbox do clipe final (o site troca `?dl=0` por `?raw=1` sozinho). Para o menu de qualidade, suba versões do mesmo clipe e escreva `video: { '4K': 'link', '1080p': 'link', '720p': 'link' }`. No celular o player começa na versão mais leve a partir de 720p.
4. `before` (opcional): link do mesmo clipe sem VFX. Liga o botão No VFX / With VFX no player.
5. `thumb`: link de uma imagem de capa. Sem ela, o site desenha uma capa provisória.
6. `post`: link do post no Instagram.
7. `story`: os três textos da página do projeto (The brief, What I did, The result).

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
