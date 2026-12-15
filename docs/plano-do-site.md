# DYTHZ — Plano do site

Plano de seções, interações e animações do site de portfólio. Parte do brief (`README.md`), das anotações do Dythz e das decisões dele de 15/12/2026, e do resumo do perfil do Instagram. Ainda não é código: depois de aprovado, vira o site.

**Decisões do Dythz (15/12/2026)**

- Portfólio com o **projeto mais recente sempre em cima**.
- Vídeos servidos do **Dropbox dele**, com um **player próprio** bonito.
- **Antes e depois de 3 trabalhos de VFX**, cada um com um texto sobre a experiência do projeto.
- **Tabela de preços** de edição de vídeo, como pacote, **interativa**. O conteúdo vem do Dythz.
- Seção de **ferramentas**.
- Depois de assistir um projeto, a pessoa é **levada para o Instagram** para entrar em contato.
- **Contato só pelo Instagram** (sem e-mail, sem formulário).
- Seção **Sobre** preenchida aos poucos.

**Regras do brief que continuam valendo**

- Pensado primeiro para o celular: a maioria vem do link da bio.
- Páginas leves: imagens em WebP, vídeo só carrega quando a pessoa aperta play.
- Cores e fontes em variáveis CSS (`--hunter`, `--sage`, `--yellow`, `--champagne`, `--brick`, `--pine`), para trocar a "era" num lugar só.
- Site em inglês. Texto curto, resultado primeiro.
- Toda animação respeita `prefers-reduced-motion`: quem pede menos movimento vê a versão parada.

---

## 1. Ordem das seções

Uma página só, com navegação fixa: **Work · Before/After · Pricing · About**, e um botão `DM "VFX"` sempre visível. No celular, a navegação vira uma barra fina no topo com a logo e esse botão.

| # | Seção | O que tem | Objetivo |
| --- | --- | --- | --- |
| 0 | Intro | Logo DYTHZ com glitch vermelho/verde (≤ 1,2 s) | Marca na primeira impressão |
| 1 | Hero | Logo, `No VFX → With VFX`, subtítulo, 2 botões, showreel | Entender em 3 segundos o que ele faz |
| 2 | Work | Portfólio, do mais recente para o mais antigo, com o player | Provar qualidade e mostrar que está ativo |
| 3 | Before / After | 3 trabalhos com swipe e texto da experiência | Mostrar o que o VFX muda |
| 4 | Toolkit | Ferramentas e o que ele faz com cada uma | Confiança técnica |
| 5 | Pricing | Pacote de edição interativo | Diretor saber quanto custa antes de mandar DM |
| 6 | About | Foto, quem é, artistas com quem trabalhou (preenchido aos poucos) | Prova social |
| 7 | Contact | Bloco grande levando ao Instagram | Fechar o trabalho |
| 8 | Rodapé | © DYTHZ e @dythzfx_ | — |

### 1.0 Intro
- Fundo Deep Pine, logo creme no centro, glitch rápido com separação de canal (Brick e Yellow Green deslocados 2–4 px), depois a logo "assenta".
- Só na primeira visita da sessão. Se a página já carregou, a intro some antes.

### 1.1 Hero
- Logo grande (SVG do repositório, em creme).
- Título `NO VFX → WITH VFX` em Anton, com o efeito **masked heading** (seção 5): as palavras aparecem uma a uma e um frame de clipe se mexe por dentro das letras.
- A seta `→` em Yellow Green entra por último.
- Subtítulo: `VFX & compositing for music videos. Working with artists and directors in the US.`
- Botões: `Book a commission` (Brick, leva ao DM do Instagram) e `See the work` (contorno creme, rola até Work).
- **Showreel** logo abaixo, no player do site (seção 2), em 16:9.

---

## 2. O player de vídeo

Um player só, usado no showreel, nos projetos e no antes/depois. Os vídeos vêm do Dropbox do Dythz.

**Visual**
- Cantoneiras de visor (viewfinder) nos 4 cantos do frame.
- Timecode no canto, contando enquanto toca: `FINAL COMP · 00:00:04:12`.
- Barra de progresso fina em Yellow Green, que engrossa ao tocar/passar o mouse. Mostra uma miniatura do frame ao arrastar, se der para gerar.
- Controles mínimos que somem depois de 2 s parado: play/pause, som, tela cheia. Fundo dos controles em Deep Pine translúcido.
- Antes de tocar: imagem de capa (poster) com o título 3D do clipe e um botão play redondo em Brick. Nada do vídeo é baixado antes do play.

**Interações**
- Tocar no vídeo: play/pause. Duplo toque nas laterais: volta/avança 5 s.
- Teclado: espaço (play/pause), setas (5 s), M (som), F (tela cheia).
- **Botão `No VFX / With VFX` durante o vídeo**, nos projetos que tiverem as duas versões: alterna entre o plate e o final no mesmo ponto do vídeo, com um corte rápido em glitch. É a versão em vídeo do swipe.
- Ao abrir, o player cresce a partir do card do projeto (transição contínua, sem corte seco).

**Tela final (leva ao Instagram)**
- Quando o vídeo termina, o frame escurece e aparece:
  - `Want this in your video?`
  - Botão Brick: `DM "VFX" on Instagram` → abre `https://ig.me/m/dythzfx_` (conversa direta) ou o perfil.
  - Link menor: `Watch again` e `Next project →`.
- A mesma chamada aparece, discreta, no canto do player depois de 80% do vídeo.

**Dropbox: como servir e cuidados**
- Usar o link de compartilhamento de cada arquivo trocando `?dl=0` por `?raw=1`, para o navegador tocar o arquivo direto no `<video>`.
- Exportar para web: MP4 H.264, 1080p, 6–8 Mbps, áudio AAC, com `faststart` (começa a tocar antes de baixar tudo). Uma versão 720p para celular, se possível.
- `preload="none"` e poster em WebP: o vídeo só gasta banda quando alguém aperta play.
- **Limite:** a Dropbox pausa os links compartilhados por 24 h quando passam do limite diário de tráfego. No plano grátis são 20 GB por dia (cerca de 300 vídeos de 1 min em 1080p assistidos inteiros); nos planos pagos, como o Plus, 1 TB por dia.
- **Plano B, se um link cair:** cada projeto guarda também um link do YouTube (não listado) ou Vimeo; se o vídeo do Dropbox der erro ao carregar, o player troca sozinho para esse link.
- Os links ficam em um arquivo só (`content/projects.json`), para trocar o lugar dos vídeos depois sem mexer no site.

---

## 3. Work (portfólio)

- **Ordem:** sempre do mais recente para o mais antigo, pela data de cada projeto. O mais recente aparece em cima, num card largo com o selo `NEW` em Yellow Green; os outros vêm numa grade (1 coluna no celular, 2 no desktop).
- Cada card: poster com o título 3D, nome do clipe, artista e o que foi feito (`3D title · compositing`). No hover/toque, um loop curto (3–5 s, sem som) do trabalho.
- Filtros em pílulas: `All · 3D Titles · Compositing · Studies`. Trocar o filtro reorganiza a grade com animação.
- Tocar no card abre a página do projeto (sheet que sobe de baixo no celular): player, créditos, texto curto e o botão para o Instagram.
- Cada card tem `View on Instagram`, levando ao post original.

**Conteúdo do Instagram para a grade** (resumo do perfil, 15/12/2026)

| Projeto | Visual | Categoria |
| --- | --- | --- |
| Memorized | Título 3D em madeira/cobre | 3D Titles |
| DOA | Título 3D cobre/cromado, frame P&B | 3D Titles |
| No Hook | Título 3D prateado na frente do artista | 3D Titles |
| Dennis Rodman | Título 3D azul em cena noturna | 3D Titles |
| Ronda Rousey | Título 3D em pedra/prata | 3D Titles |
| HighHoe (nome a confirmar) | Título 3D com glitch/pixel | 3D Titles |
| Ducking Investigation (nome a confirmar) | Título 3D sobre mão com copo | 3D Titles |
| Top Dog | Título 3D em pedra/concreto | 3D Titles |
| Why Sneeze | Título 3D sobre artista P&B | 3D Titles |
| VFX Study — Compositing (InfiniteVFX), partes 1 e 2 | Estudo de compositing | Studies |

A assinatura dele é clara: **título 3D com material (cromo, cobre, pedra, madeira) integrado ao frame do clipe**. O site deve deixar isso evidente logo na grade, com os posters mostrando o título.

---

## 4. Before / After (3 trabalhos)

Três projetos, cada um num bloco grande, um abaixo do outro.

**Cada bloco tem**
1. O **swipe No VFX / With VFX** (abaixo).
2. Título do clipe, artista, diretor.
3. **A experiência do projeto**, em 3 partes curtas:
   - `The brief` — o que o artista/diretor pediu
   - `What I did` — o que foi feito no shot (aqui cabem "roto", "track", "comp")
   - `The result` — o que mudou no clipe, prazo, feedback do cliente
4. Botão `Watch the full video` (abre o player) e o botão para o Instagram.

**O swipe**
- As duas imagens (mesmo frame, 1920×1080) sobrepostas; a "With VFX" é revelada por uma divisória vertical.
- Selo `NO VFX` (pílula com contorno creme) à esquerda e `WITH VFX` (pílula Brick) à direita.
- Divisória: linha creme de 2 px com uma alça redonda com `←→` em Yellow Green. Cantoneiras de visor e timecode por cima.
- Celular: arrastar com o dedo; toque simples alterna entre 0% e 100%. O arrasto só "pega" depois de alguns pixels na horizontal, para não travar a rolagem.
- Teclado: a alça é um controle deslizante acessível; setas movem 5%, Home/End vão aos extremos.
- **Dica de entrada:** quando o bloco aparece na tela pela primeira vez, a divisória se mexe sozinha (vai a 85%, volta a 15%, para em 50%), ensinando que dá para arrastar.
- Técnica: `clip-path` na imagem de cima; imagens com `srcset` 640/1280/1920 px.

**Quais 3 trabalhos?** Falta o Dythz escolher. Precisam ter o plate original (No VFX). Pelo diagnóstico do Instagram, a grade hoje não mostra nenhum antes/depois, então esses 3 servem também para os posts fixados e o destaque "Before/After" do perfil.

---

## 5. Animações de texto e de projetos

### Texto
| Onde | Efeito | Referência |
| --- | --- | --- |
| Hero e Contact | **Masked heading**: texto como janela para um frame de clipe que se mexe, palavras reveladas uma a uma | React Bits — Masked Heading |
| Títulos de seção (`WORK`, `PRICING`…) | Linha sobe de dentro de uma máscara ao entrar na tela | — |
| Nome dos projetos | **Scramble**: letras embaralham e formam o nome, como um timecode travando | React Bits — textos animados |
| Timecodes e preços | Números que rodam até o valor final | — |
| About | Marquee de nomes de artistas em Anton | — |
| Logo | Glitch com separação de canal (intro e hover na navegação) | Brief |

### Projetos
- **Entrada dos cards:** sobem 24 px e aparecem em sequência (60–80 ms entre um e outro), só na primeira vez.
- **Hover no desktop:** leve inclinação 3D (até 4°) e as cantoneiras de visor "fecham" sobre o frame.
- **Abrir projeto:** o card cresce até virar a página do projeto com o player.
- **Filtros:** reorganização animada da grade.
- **Rolagem:** parallax leve nos frames grandes (até 30 px). Nada de travar a rolagem da página.

### Regras de movimento (skills do Emil Kowalski)
- 150–300 ms para interface, até ~800 ms para entrada de títulos.
- `ease-out` para o que entra, molas para o que é arrastado.
- Animar só `transform`, `opacity` e `clip-path`, para não travar no celular.
- Tudo pode ser interrompido: se a pessoa arrasta durante a dica do swipe, a dica para na hora.

---

## 6. Toolkit (ferramentas)

- Faixa de logos das ferramentas correndo devagar, pausando ao tocar.
- Ao tocar numa ferramenta, aparece uma linha: `After Effects — 3D titles & comp`.
- Abaixo, os serviços em cards pequenos com um mini-loop cada (SVG leve): `3D Titles`, `Compositing`, `Rotoscoping`, `Tracking`, `Cleanup`, `Video Editing`.
- **Falta o Dythz confirmar** a lista de ferramentas e de serviços.

---

## 7. Pricing (pacote de edição, interativo)

O conteúdo (itens, preços, prazos) vem do Dythz. A estrutura:

**Pacote base** — card grande em Hunter Green
- Nome: `[nome do pacote]`
- Preço: `$[valor]`
- O que inclui: `[item]`, `[item]`, `[item]`
- Prazo: `[x] days`

**Montar o pacote (interativo)**
- Abaixo do card, opções que a pessoa liga e desliga, e o total no card se atualiza na hora (número rodando até o valor novo):
  - `[ ] 3D title +$[valor]`
  - `[ ] Extra VFX shot +$[valor] cada` (com botões − / +)
  - `[ ] Rush delivery +$[valor]`
  - `[ ] [outro extra]`
- Um resumo fixo no rodapé do card no celular: `Your package: $[total] · [x] days`.
- Botão `Send this package on Instagram`: abre o DM e, se der, copia para a área de transferência um texto pronto (`Hi! I want the [pacote] + 3D title + 2 extra shots`), para a pessoa só colar.
- Linha pequena: `Final price confirmed by DM.`

**Ainda a definir com o Dythz:** se é um pacote só ou 2–3 níveis (ex.: Basic / Pro / Full), a moeda (USD, já que o público é dos EUA) e o que entra em cada item.

---

## 8. About (preenchido aos poucos)

- Foto ou frame de trabalho com cantoneiras de visor.
- 2–3 frases: quem é, Brasil → EUA, remoto.
- Marquee com artistas/clipes em que trabalhou.
- Contadores (`+X music videos`, `X artists`) só quando tiver números reais.

**Perguntas para ir preenchendo**
1. Há quanto tempo você faz VFX, e como começou?
2. De que cidade você é?
3. Com quais artistas ou diretores já trabalhou (que pode citar)?
4. O que você mais gosta de fazer num clipe?
5. Uma frase sua sobre como você trabalha (prazo, comunicação).
6. Tem foto sua para usar, ou prefere um frame de trabalho?

---

## 9. Contact (só Instagram)

- Bloco inteiro em Hunter Green.
- Título com masked heading: `Got a shot your budget couldn't film?`
- Texto: `DM "VFX" on Instagram with the video, the deadline and the shots you need.`
- Botão grande Brick: `DM "VFX" on Instagram` → `https://ig.me/m/dythzfx_`.
- Rodapé: © DYTHZ · @dythzfx_.

---

## 10. Ligação com o Instagram

Do resumo do perfil (15/12/2026): bio sem CTA, sem link, sem destaques e nenhum antes/depois na grade. O site resolve parte disso:

- **Link da bio → site.** A nova bio já planejada termina em `DM "VFX" for commissions ↓`.
- **Destaques ↔ seções do site:** Reel → Hero, Before/After → seção 4, Clients → About, Work with me → Pricing.
- **Posts fixados:** showreel, melhor antes/depois e "open for commissions", os mesmos que abrem o site.
- **Mesmo selo No VFX / With VFX** nos posts e no site.
- **Cada projeto novo** entra no site no topo do Work (mais recente em cima) no mesmo dia do post, com o link do post.
- O avatar amarelo ainda não combina com a paleta nova; o site usa a paleta Christmas era.

---

## 11. Skills e referências

| Referência | Vale usar? | Para quê |
| --- | --- | --- |
| **Emil Kowalski — skills** (`emilkowalski/skills`) | **Sim, a mais útil** | `animate`, `gestures` (swipe e player), `choreograph` (entrada dos cards), `mobile-native` (problemas de celular), `animation-performance`, `review-animations` no final |
| **React Bits — Masked Heading** | **Sim** | Hero e Contact; outros textos animados do mesmo site para nomes e títulos |
| **Mobbin — Discover sites** | Sim, como inspiração | Layouts de sites reais; precisa de conta para ver a maior parte |
| **Frontend Design (Anthropic)** | **Sim** | Direção visual, tipografia e layout fora do "site genérico" |
| **Theme Factory (Anthropic)** | Talvez | Criar os temas das próximas "eras" |
| **Canvas Design (Anthropic)** | Talvez | Imagem de compartilhamento (Open Graph) e posters dos projetos |
| **Brand Guidelines (Anthropic)** | Só como modelo | Ela aplica a marca da Anthropic; serve de modelo para uma skill `dythz-brand` |
| **Brand Identity** (`rampstackco/claude-skills`) | Pouco | A identidade já existe; o mesmo repositório tem `frontend-component-build`, `accessibility-audit` e `performance-optimization`, que servem mais |
| **Brandkit** (`Leonxlnx`) | Não agora | Gera brand boards e conceitos de logo; a logo já está pronta |
| **Tillwell brand skill** (`griffinwooldridge/...`) | Não encontrei | O link veio cortado; falta o link completo |

**Sugestão:** criar uma skill própria `dythz-brand` (paleta, fontes, selos, tom de voz) a partir do brief. Nenhuma skill foi instalada ainda.

---

## 12. Stack e arquivos

- **Astro** (página estática e rápida) com partes em **React** só onde tem interação: player, swipe, grade, pricing.
- **Motion** para layout, molas e gestos. Componentes do React Bits copiados para o projeto e ajustados às variáveis de cor.
- Hospedagem grátis: Vercel ou Netlify.

```
portfolio/
├─ docs/plano-do-site.md
├─ src/
│  ├─ styles/tokens.css        ← variáveis da era (cores, fontes)
│  ├─ content/projects.json    ← projetos, vídeos, antes/depois, textos
│  ├─ content/pricing.json     ← pacote e extras
│  ├─ components/
│  │  ├─ VideoPlayer.tsx       ← player com tela final para o Instagram
│  │  ├─ BeforeAfter.tsx       ← swipe No VFX / With VFX
│  │  ├─ ProjectGrid.tsx / ProjectSheet.tsx
│  │  ├─ PricingBuilder.tsx
│  │  ├─ MaskedHeading.tsx
│  │  └─ Toolkit.tsx
│  └─ pages/index.astro
└─ public/work/<projeto>/{poster,no-vfx,with-vfx}.webp
```

Cada projeto em `projects.json`:

```json
{
  "slug": "memorized",
  "title": "Memorized",
  "artist": "[artista]",
  "director": "[diretor]",
  "date": "2026-11-01",
  "services": ["3D title", "compositing"],
  "category": "3d-titles",
  "poster": "/work/memorized/poster.webp",
  "video": "https://www.dropbox.com/scl/fi/.../memorized.mp4?raw=1",
  "videoNoVfx": "https://www.dropbox.com/scl/fi/.../memorized-plate.mp4?raw=1",
  "fallbackVideo": "https://youtu.be/...",
  "beforeAfter": {
    "before": "/work/memorized/no-vfx.webp",
    "after": "/work/memorized/with-vfx.webp",
    "brief": "[o que pediram]",
    "whatIDid": "[o que foi feito]",
    "result": "[o resultado]"
  },
  "instagram": "https://www.instagram.com/p/..."
}
```

O site ordena pela `date`, do mais recente para o mais antigo, então basta adicionar o projeto novo com a data certa.

---

## 13. O que falta do Dythz

1. Quais **3 trabalhos** vão para o antes/depois, com o frame No VFX e o With VFX de cada um, e a história de cada projeto.
2. Os **links do Dropbox** dos vídeos (e, se der, uma versão no YouTube não listado como plano B).
3. O **pacote de preços**: itens, valores, prazos e extras.
4. A **lista de ferramentas** e de serviços.
5. As respostas do **About** (seção 8), aos poucos.
6. Data de cada projeto, artista e diretor, para a ordem e os créditos.
7. O link completo da skill **Tillwell**.
8. Confirmar os nomes "HighHoe" e "Ducking Investigation", lidos de miniaturas cortadas.
