# DYTHZ — Brief do site de portfólio

Documento de referência para criar o site de portfólio do Dythz. Explica quem ele é, para quem o site existe, a identidade visual, o conteúdo e o que cada página precisa ter. O design do site será feito pelo próprio Dythz. Este brief define o conteúdo e as regras de marca.

---

## 1. Quem é o Dythz

- **Nome artístico:** Dythz
- **Instagram:** [@dythzfx_](https://www.instagram.com/dythzfx_/), com 2.702 seguidores em dezembro de 2026
- **O que faz:** VFX e compositing para videoclipes, com destaque para títulos 3D, efeitos e integração de elementos em clipes de rap e hip-hop
- **Base:** Brasil, trabalhando remoto para artistas e diretores dos EUA
- **Ferramentas:** [completar: After Effects, Nuke, DaVinci Resolve, Blender…]

**Frase de posicionamento (em inglês, para o site):**

> VFX & compositing for music videos. I add the shot your budget couldn’t film.

---

## 2. Objetivo do site

O site é a **vitrine que fecha o trabalho**. O Instagram atrai, e o site convence o diretor ou editor a mandar mensagem.

O que o visitante precisa entender em poucos segundos:

1. Que o Dythz faz VFX para videoclipes
2. Qual é a qualidade, mostrada pelo antes/depois
3. Como contratar: DM no Instagram ou e-mail

**Métrica de sucesso:** mensagens de diretores, editores e artistas dos EUA, e não visitas ou likes.

---

## 3. Público

| Quem | O que procura | O que precisa ver |
| --- | --- | --- |
| Diretores de videoclipe (EUA) | Alguém confiável para os shots de VFX | Antes/depois, showreel, prazo |
| Editores de videoclipe | Alguém para quem repassar o VFX | Breakdowns, comunicação clara |
| Artistas e managers | Clipe com cara de alto orçamento | Trabalhos com artistas conhecidos |

**Idioma do site:** inglês. O público é dos EUA.

---

## 4. Identidade visual

### Logo

- A palavra **DYTHZ** escrita com a fonte **Heartless** (Lettersiro Studio), num estilo agressivo, de black metal / rap
- Usar em creme sobre fundo escuro ou verde, ou em verde-escuro sobre creme
- Arquivo vetorial: `dythz-logo.svg`, com a logo convertida em contorno (não depende da fonte instalada)
- **Licença:** a Heartless é grátis só para uso pessoal. Antes de usar o site para vender serviços, comprar a licença comercial em blackmetalfont.com/heartless

### Paleta atual: Christmas era

A paleta muda por “eras”. O site deve guardar as cores em variáveis, para trocar tudo num lugar só.

| Nome | Hex | Uso |
| --- | --- | --- |
| Hunter Green | `#386641` | Fundo principal, blocos |
| Sage Green | `#6A994E` | Apoio, cards |
| Yellow Green | `#A7C957` | Destaques, setas, links |
| Champagne Mist | `#F2E8CF` | Texto sobre escuro, logo |
| Blushed Brick | `#BC4749` | Selo “With VFX”, botões de CTA |
| Deep Pine (apoio) | `#1E3524` | Fundo escuro |

**Contraste:** texto creme sobre Deep Pine ou Hunter Green. Texto escuro sobre Yellow Green. Branco sobre o Brick só em texto grande ou em negrito.

### Tipografia

| Função | Fonte | Regras |
| --- | --- | --- |
| Logo | Heartless | Só na logo, nunca em texto corrido |
| Títulos | Anton (condensada, no lugar da Brunson) | Caixa alta, entrelinha curta |
| Texto | Inter | Espaçamento entre letras de −40 (−0.04em) |

### Elementos de marca

- **Selo NO VFX / WITH VFX:** pílula com contorno creme para “No VFX” e pílula vermelha (Brick) para “With VFX”
- **Seta →** entre o antes e o depois, em Yellow Green
- **Cantoneiras de visor** (viewfinder) nos cantos dos frames de vídeo
- **Timecode** pequeno no canto do frame, por exemplo `FINAL COMP · 00:00:04:12`
- **Logo animado:** efeito glitch rápido, com separação em vermelho e verde, que pode servir de loading ou de intro

---

## 5. Tom de voz

- Direto, confiante e curto. Frases de 1 linha.
- Fala com quem contrata, não com outros artistas: resultado primeiro, técnica depois.
- Sem jargão demais. “Roto”, “comp” e “plate” só aparecem nos breakdowns.

**Exemplos de texto:**

- Hero: `No VFX → With VFX`
- Subtítulo: `VFX & compositing for music videos. Working with artists and directors in the US.`
- CTA principal: `Book a commission`
- CTA secundário: `DM "VFX" on Instagram`
- Contato: `Send the video, the deadline and the shots you need. I reply within 24h.`

---

## 6. Estrutura do site

Uma página longa (one-page), com navegação fixa: **Work · Breakdowns · About · Contact**.

### 6.1 Hero

- Logo DYTHZ grande
- Título `No VFX → With VFX`
- Subtítulo de posicionamento
- Botões: `Book a commission` (Brick) e `See the work` (contorno)
- **Showreel** logo abaixo, em 16:9 (embed do YouTube ou Vimeo)

### 6.2 Work (trabalhos)

- Grade de cards, com 2 colunas no desktop e 1 no celular
- Cada card tem um **slider antes/depois**: o visitante arrasta para comparar o No VFX e o With VFX
- Abaixo do slider: título do clipe, artista e o que foi feito (por exemplo, `3D title · compositing`)
- Opcional: clicar abre o vídeo completo

### 6.3 Breakdowns

- Vídeos curtos (20–40s) mostrando as camadas
- Ou um passo a passo visual: **Plate → Roto & track → Comp → Grade**

### 6.4 About

- Foto ou frame de trabalho
- 2 a 3 frases: quem é, de onde é, com quem trabalha e quais ferramentas usa
- Lista de artistas ou clipes em que trabalhou (prova social)

### 6.5 Contact

- Bloco de destaque no verde
- Botão para DM no Instagram + e-mail visível em texto
- Opcional: formulário simples (nome, link do vídeo, prazo, quantos shots)

### 6.6 Rodapé

- © DYTHZ, @dythzfx_ e e-mail

---

## 7. Conteúdo disponível (do Instagram)

Trabalhos que já aparecem na grade do Instagram e podem entrar no site:

| Trabalho | Tipo | Observação |
| --- | --- | --- |
| Memorized | Título 3D em clipe | [artista] |
| DOA | Título 3D em clipe | [artista] |
| No Hook | Título 3D em clipe | [artista] |
| Dennis Rodman | Título 3D em clipe | [artista] |
| Ronda Rousey | Título 3D em clipe | [artista] |
| Top Dog | Título 3D em clipe | [artista] |
| Why Sneeze | Título 3D em clipe | [artista] |
| VFX Study — Compositing (InfiniteVFX), partes 1 e 2 | Estudo de compositing | Bom para a seção de breakdowns |

**Para cada trabalho, separar:**

- [ ] 1 frame **No VFX** (JPG, 1920×1080)
- [ ] 1 frame **With VFX** do mesmo momento (JPG, 1920×1080)
- [ ] Nome do artista e do diretor
- [ ] Link do clipe completo (YouTube)
- [ ] O que foi feito, numa linha

**Também separar:**

- [ ] Showreel atualizado (link do YouTube ou Vimeo)
- [ ] 1 ou 2 breakdowns
- [ ] Foto ou retrato para o About
- [ ] E-mail profissional

---

## 8. Requisitos técnicos

- Responsivo, pensado primeiro para o celular: a maioria dos visitantes vem do link da bio do Instagram
- Carregamento rápido: imagens em WebP ou JPG otimizado, vídeos por embed (não hospedar MP4 pesado)
- Cores e fontes em variáveis CSS, para trocar a “era” num lugar só
- SEO básico: título `DYTHZ — VFX for Music Videos`, meta description e imagem de compartilhamento (Open Graph)
- Hospedagem grátis: Vercel, Netlify ou GitHub Pages, com domínio próprio quando tiver
- Acessibilidade: o slider antes/depois funciona com o teclado, as imagens têm texto alternativo e o contraste segue a paleta

---

## 9. Ligação com o Instagram

- O site vira o **link da bio**
- A bio aponta para o site: `DM "VFX" for commissions ↓`
- Destaques do Instagram (Reel, Before/After, Clients, Work with me) espelham as seções do site
- O mesmo selo No VFX / With VFX aparece nos posts e nos cards do site, para a marca ficar reconhecível nos dois lugares

---

## 10. Checklist antes de publicar

- [ ] Showreel no topo e funcionando
- [ ] Pelo menos 4 trabalhos com antes/depois
- [ ] Textos entre colchetes substituídos
- [ ] Testado no celular
- [ ] E-mail e Instagram funcionando
- [ ] Licença comercial da fonte Heartless resolvida
- [ ] Link do site na bio do Instagram
