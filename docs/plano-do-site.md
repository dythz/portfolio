# DYTHZ — Plano do site

Plano de seções, interações e animações do site de portfólio. Parte do brief (`README.md`) e das anotações do Dythz de 15/12/2026. Ainda não é código: depois de aprovado, vira o site.

**Regras do brief que valem para tudo aqui**

- Pensado primeiro para o celular (a maioria vem do link da bio).
- Páginas leves: imagens em WebP/AVIF, vídeos por embed (YouTube ou Vimeo), nada de MP4 pesado hospedado.
- Cores e fontes em variáveis CSS (`--hunter`, `--sage`, `--yellow`, `--champagne`, `--brick`, `--pine`), para trocar a "era" num lugar só.
- Site em inglês. Texto curto, resultado primeiro.
- Toda animação respeita `prefers-reduced-motion`: quem pede menos movimento vê a versão parada.

> **Pendente:** a análise do Instagram (seção 4) foi feita com a lista de trabalhos do brief, porque o perfil pede login e não consegui abrir. Os pontos marcados com **[IG]** precisam ser confirmados olhando o perfil.

---

## 1. Ordem das seções

Uma página só, com navegação fixa: **Work · Breakdowns · About · Contact**. No celular, a navegação vira uma barra fina no topo com a logo e um botão `Book`.

| # | Seção | O que tem | Objetivo |
| --- | --- | --- | --- |
| 0 | Intro / loading | Logo DYTHZ com glitch vermelho/verde (≤ 1,2 s) | Marca na primeira impressão |
| 1 | Hero | Logo, `No VFX → With VFX`, subtítulo, 2 botões, showreel | Entender em 3 segundos o que ele faz |
| 2 | Latest drop | O trabalho mais recente em destaque | Mostrar que está ativo |
| 3 | Work | Grade de trabalhos com swipe antes/depois | Provar qualidade |
| 4 | Breakdowns | Camadas de um shot, passo a passo | Mostrar processo para editores |
| 5 | Toolkit | Ferramentas que usa | Confiança técnica |
| 6 | Skills | O que ele entrega (títulos 3D, comp, roto…) | Diretor saber o que pedir |
| 7 | About | Foto, 2–3 frases, artistas com quem trabalhou | Prova social |
| 8 | Contact | DM no Instagram, e-mail, formulário curto | Fechar o trabalho |
| 9 | Rodapé | © DYTHZ, @dythzfx_, e-mail | — |

### 1.0 Intro / loading
- Fundo Deep Pine, logo creme no centro, glitch rápido com separação de canal (vermelho Brick e verde Yellow Green deslocados 2–4 px), depois a logo "assenta".
- Só na primeira visita da sessão (`sessionStorage`). Se o showreel já carregou, a intro some antes.

### 1.1 Hero
- Logo grande (SVG do repositório, em creme).
- Título `NO VFX → WITH VFX` em Anton, com o efeito de **masked heading** (ver seção 5): as palavras aparecem uma a uma e um frame de vídeo/cor se mexe por dentro das letras.
- A seta `→` em Yellow Green entra por último, com um pequeno "empurrão".
- Subtítulo: `VFX & compositing for music videos. Working with artists and directors in the US.`
- Botões: `Book a commission` (Brick, sólido) e `See the work` (contorno creme).
- **Showreel** em 16:9 logo abaixo, com cantoneiras de visor e timecode `SHOWREEL · 00:00:00:00` que conta enquanto toca. O embed só carrega quando o usuário toca (imagem de capa + botão play), para a página abrir rápido.

### 1.2 Latest drop (post principal / o mais recente)
- Um card largo, maior que os da grade, com selo `NEW` em Yellow Green.
- Mostra o slider antes/depois do trabalho mais recente + título do clipe, artista e o que foi feito.
- Botão `Watch full video` (abre o clipe no YouTube).
- Fácil de trocar: os dados vêm de um arquivo (`content/latest.json` ou do primeiro item de `projects.json` com `featured: true`).
- **[IG]** Qual é o trabalho mais recente? Pelo brief, a grade tem Memorized, DOA, No Hook, Dennis Rodman, Ronda Rousey, Top Dog e Why Sneeze; falta saber qual saiu por último.

### 1.3 Work
- Grade: 1 coluna no celular, 2 no desktop.
- Cada card = **swipe No VFX / With VFX** (seção 2) + título + artista + linha do que foi feito (`3D title · compositing`).
- Filtros em pílulas no topo: `All · 3D Titles · Compositing · Studies`. Trocar o filtro reorganiza a grade com animação de layout (os cards deslizam para o lugar novo).
- Tocar no card abre um painel em tela cheia (sheet que sobe de baixo no celular) com: vídeo completo por embed, antes/depois grande, créditos (artista, diretor) e 1–3 frames extras.

### 1.4 Breakdowns
- Um shot por vez, mostrado em 4 etapas: **Plate → Roto & track → Comp → Grade**.
- Interação: uma régua de 4 pontos embaixo do frame; arrastar ou tocar troca a camada (crossfade). No desktop, a rolagem da página avança as etapas (seção "presa" na tela enquanto rola).
- Bom lugar para o **VFX Study — Compositing (InfiniteVFX), partes 1 e 2** que estão no Instagram.
- Opcional: vídeos curtos de 20–40 s por embed no lugar das imagens.

### 1.5 Toolkit (ferramentas)
- Linha de ícones/logos em faixa que corre devagar (marquee), pausando no hover/toque.
- Ao tocar numa ferramenta, aparece uma frase curta do uso: `After Effects — 3D titles & comp`.
- **Falta você confirmar a lista.** O brief deixou em aberto: After Effects, Nuke, DaVinci Resolve, Blender… (e talvez Element 3D, Mocha, Cinema 4D?).

### 1.6 Skills (habilidades)
- Grade de 6 cards pequenos, cada um com um verbo e um mini-loop de animação:
  - `3D Titles` — letras giram em 3D e assentam
  - `Compositing` — duas camadas se juntam
  - `Rotoscoping` — um contorno se desenha em volta de uma forma
  - `Tracking` — pontos de track seguem um alvo
  - `Cleanup` — um objeto some com um "wipe"
  - `Color / Grade` — a imagem passa de flat para graduada
- Os loops são SVG/CSS leves (nada de vídeo), e só tocam quando o card está na tela.
- **[IG]** Confirmar quais desses você realmente oferece e se falta algum (ex.: efeitos de partícula, set extension, screen replacement).

### 1.7 About
- Foto ou frame de trabalho com cantoneiras de visor.
- 2–3 frases (do brief): quem é, Brasil → EUA, remoto, ferramentas.
- Faixa de prova social: nomes de artistas/clipes passando em Anton, grandes, em marquee.
- Número animado (contador): `+X music videos`, `X artists`, `24h reply` — só se tiver números reais.

### 1.8 Contact
- Bloco inteiro em Hunter Green.
- Título grande `Got a shot your budget couldn't film?` com o mesmo efeito de máscara do hero.
- Texto: `Send the video, the deadline and the shots you need. I reply within 24h.`
- Botões: `DM "VFX" on Instagram` e e-mail visível em texto (com botão de copiar).
- Formulário curto opcional (nome, link do vídeo, prazo, quantos shots). Sem back-end próprio: Formspree, Netlify Forms ou mailto.

---

## 2. Como funciona o swipe No VFX / With VFX

**Visual**
- As duas imagens (1920×1080, mesmo frame) ficam sobrepostas. A "With VFX" é revelada por uma divisória vertical.
- Selo `NO VFX` (pílula com contorno creme) no canto esquerdo e `WITH VFX` (pílula Brick) no canto direito. Cada selo some suavemente quando o lado dele está quase todo escondido.
- Divisória: linha creme de 2 px com uma alça redonda no meio contendo `←→` em Yellow Green.
- Cantoneiras de visor e timecode `FINAL COMP · 00:00:04:12` por cima.

**Interação**
- Celular: arrastar com o dedo (a divisória segue o dedo, sem atraso). Toque simples alterna entre 0 % e 100 %.
- Desktop: arrastar com o mouse; opção de a divisória seguir o cursor só no hover.
- Teclado (exigência do brief): a alça é um `input type="range"` acessível; setas movem de 5 em 5 %, Home/End vão aos extremos. `aria-label="Compare No VFX and With VFX"`.
- Evitar conflito com a rolagem: o arrasto horizontal só "pega" depois de alguns pixels na horizontal; arrasto vertical continua rolando a página.

**Animação de entrada ("hint")**
- Quando o card entra na tela pela primeira vez, a divisória faz um movimento sozinha: vai de 50 % até 85 %, volta até 15 % e para em 50 % (≈ 1,2 s, com mola). Isso ensina que dá para arrastar, sem texto.

**Variações**
- **Vídeo x vídeo:** em vez de imagens, dois loops curtos (MP4 leve de 3–5 s, sem som, ou GIF/WebM) sincronizados. Usar só no "Latest drop" para manter o site leve.
- **Modo "flash":** um botão `Hold to see No VFX` no celular: segurar mostra o plate original, soltar volta para o final.

**Técnica**
- `clip-path: inset(0 0 0 X%)` na imagem de cima (mais rápido que mudar largura).
- Imagens com `loading="lazy"`, `srcset` com 640 / 1280 / 1920 px.

---

## 3. Animações de texto e de projetos

### Texto
| Onde | Efeito | Referência |
| --- | --- | --- |
| Hero e Contact | **Masked heading**: texto como janela para um fundo que se mexe (frame de clipe ou mesh com a paleta), palavras reveladas uma a uma | React Bits — Masked Heading |
| Títulos de seção (`WORK`, `BREAKDOWNS`…) | Linha sobe de dentro de uma máscara (clip) ao entrar na tela | Padrão comum de "reveal" |
| Nome dos projetos | **Scramble/decode**: letras embaralham e formam o nome, como um timecode travando | React Bits — Decrypted/Scrambled Text |
| Timecodes | Contador que roda até o valor final | — |
| Prova social | Marquee de nomes grandes em Anton, velocidade muda com a rolagem | — |
| Logo | Glitch com separação de canal (intro e hover da logo na navegação) | Brief, seção 4 |

### Projetos
- **Entrada dos cards:** sobem 24 px e aparecem em sequência (stagger de 60–80 ms), só na primeira vez.
- **Hover no desktop:** o card inclina levemente (tilt 3D de até 4°) e as cantoneiras de visor "fecham" sobre o frame.
- **Abrir projeto:** o card cresce até virar o painel de detalhe (shared layout transition), em vez de um corte seco.
- **Filtros:** reorganização animada da grade.
- **Breakdowns:** crossfade entre camadas + a régua de etapas se preenche.
- **Rolagem:** leve parallax nos frames grandes (≤ 30 px de deslocamento). Nada de scroll-jacking fora da seção de breakdowns.

### Regras de movimento (do Emil Kowalski)
- Durações curtas: 150–300 ms para interface, até ~800 ms para entradas de título.
- `ease-out` para coisas que entram, molas para coisas arrastadas.
- Animar só `transform` e `opacity` (e `clip-path` no slider) para não travar no celular.
- Tudo interrompível: se o usuário arrasta durante o "hint", o hint para na hora.

### Stack sugerida
- **Astro** (página estática, rápida, ótima para one-page) com ilhas em **React** só onde tem interação (slider, grade, breakdowns).
- **Motion** (antigo Framer Motion) para layout, molas e gestos; **GSAP + ScrollTrigger** só se a seção de breakdowns presa na rolagem pedir.
- Componentes do **React Bits** copiados para dentro do projeto (são código aberto), adaptados às variáveis de cor.
- Hospedagem: Vercel ou Netlify (grátis), domínio próprio depois.

---

## 4. Portfólio interativo a partir do Instagram

> Feito com a lista do brief. Os pontos **[IG]** dependem de olhar o perfil.

**O que já se sabe (brief, seção 7)**
- Formato principal: títulos 3D em clipes de rap (Memorized, DOA, No Hook, Dennis Rodman, Ronda Rousey, Top Dog, Why Sneeze).
- Estudo de compositing em 2 partes (InfiniteVFX).
- Destaques previstos: Reel, Before/After, Clients, Work with me — que espelham as seções do site.

**Ideias de interação**
1. **Grade estilo perfil:** na seção Work, uma opção de visualização "Grid" que imita a grade 3×3 do Instagram (proporção 4:5). No hover/toque, o quadrado mostra o antes/depois em loop. Quem vem da bio reconhece na hora.
2. **Stories de breakdown:** os destaques "Before/After" e "Clients" viram uma barra de círculos no topo da seção Work. Tocar abre um player vertical estilo stories (barras de progresso, tocar para avançar) com frames do antes → depois → créditos. Formato vertical 9:16, natural para o conteúdo que já existe.
3. **Título 3D interativo:** para os trabalhos de título 3D, um card onde o título gira levemente seguindo o dedo/mouse (imagem em camadas com parallax, ou um modelo leve em three.js só se valer o peso).
4. **"Spot the VFX":** num frame final, o visitante toca onde acha que tem efeito; pontos aparecem marcando o que foi adicionado. Brincadeira curta, ótima para diretor entender o nível de integração.
5. **Linha do tempo de um shot:** arrastar uma régua de timecode e ver o shot evoluir do plate ao final (mesma base da seção Breakdowns).
6. **Link de volta para o post:** cada projeto tem `View on Instagram` levando ao post original, para mostrar números e comentários reais.

**[IG] Falta confirmar no perfil**
- Quais 4–6 posts têm melhor resposta (para a grade e o Latest drop).
- Quais posts já são antes/depois (carrossel com 2 frames, ou reel com corte).
- Qual o trabalho mais recente.
- Formatos usados: reels verticais, carrosséis, imagens únicas — isso decide se o player de stories (ideia 2) entra.

---

## 5. Skills e referências que você listou

| Referência | Vale usar? | Para quê |
| --- | --- | --- |
| **Emil Kowalski — skills** (`emilkowalski/skills`) | **Sim, a mais útil** | `animate`, `gestures` (o swipe antes/depois), `choreograph` (stagger dos cards), `mobile-native` (bugs de celular), `animation-performance`, `review-animations` no final |
| **React Bits — Masked Heading** | **Sim** | Título do hero e do contact. Também há outros textos animados no mesmo site (scramble, split text) |
| **Mobbin — Discover sites** | Sim, como inspiração | Ver layouts de sites reais; precisa de conta para ver a maior parte |
| **Frontend Design (Anthropic)** | **Sim** | Guiar o visual para fugir do "site genérico de IA": direção estética, tipografia, layout |
| **Brand Guidelines (Anthropic)** | Não diretamente | Ela aplica a marca da *Anthropic*. Serve só como modelo de como escrever uma skill com a marca DYTHZ |
| **Theme Factory (Anthropic)** | Talvez | Útil para criar os temas das "eras" (Christmas era hoje, outras depois) com cor + fonte |
| **Canvas Design (Anthropic)** | Talvez | Gerar peças estáticas (imagem de compartilhamento Open Graph, posters de projeto), não o site |
| **Brand Identity** (`rampstackco/claude-skills`) | Pouco | A identidade já existe no brief. Pode ajudar a organizar o "motion" da marca. O mesmo repositório tem `frontend-component-build`, `accessibility-audit` e `performance-optimization`, que servem mais |
| **Brandkit** (Taste Skill, `Leonxlnx`) | Não agora | Gera imagens de brand board e conceitos de logo; a logo já está pronta |
| **Tillwell brand skill** (`griffinwooldridge/...`) | Não encontrei | O link veio cortado e a busca não achou o repositório. Mande o link completo |

**Sugestão:** criar uma skill própria `dythz-brand` no repositório (paleta, fontes, selos, tom de voz) usando o brief, no formato que a Brand Guidelines e a Tillwell usam. Assim qualquer página nova sai na marca.

Nenhuma dessas skills foi instalada ainda.

---

## 6. Estrutura de arquivos proposta

```
portfolio/
├─ docs/plano-do-site.md
├─ src/
│  ├─ styles/tokens.css        ← variáveis da era (cores, fontes)
│  ├─ content/projects.json    ← trabalhos, antes/depois, créditos, featured
│  ├─ components/
│  │  ├─ BeforeAfter.tsx       ← swipe No VFX / With VFX
│  │  ├─ MaskedHeading.tsx
│  │  ├─ ProjectCard.tsx / ProjectSheet.tsx
│  │  ├─ Breakdown.tsx
│  │  └─ Toolkit.tsx / Skills.tsx
│  └─ pages/index.astro
└─ public/work/<projeto>/{no-vfx,with-vfx}.webp
```

Cada trabalho em `projects.json`:

```json
{
  "slug": "memorized",
  "title": "Memorized",
  "artist": "[artista]",
  "director": "[diretor]",
  "services": ["3D title", "compositing"],
  "category": "3d-titles",
  "before": "/work/memorized/no-vfx.webp",
  "after": "/work/memorized/with-vfx.webp",
  "video": "https://youtube.com/...",
  "instagram": "https://instagram.com/p/...",
  "date": "2026-11-01",
  "featured": false
}
```

---

## 7. O que falta de você

1. Acesso ao Instagram (ou prints da grade e dos destaques) para fechar a seção 4.
2. Lista de ferramentas que você usa.
3. Quais skills/serviços você oferece (seção 1.6).
4. O link completo da skill Tillwell.
5. Do brief: frames antes/depois de pelo menos 4 trabalhos, nomes de artistas e diretores, link do showreel e e-mail profissional.
