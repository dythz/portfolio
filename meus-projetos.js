/*
  =====================================================================
  MEUS PROJETOS
  Aqui fica tudo o que aparece de cada projeto no site. Pode mudar à vontade.

  Como editar:
  1. Abra este arquivo no Bloco de Notas ou no VS Code.
  2. Mude o texto depois dos dois-pontos, ou escreva embaixo de [The brief],
     [What I did] e [The result]. Pode escrever vários parágrafos: deixe uma
     linha em branco entre eles.
  3. Salve e atualize a página (F5) em http://localhost:8000/

  Regras:
  - Cada projeto começa com uma linha "=== nome". O nome é o endereço do
    projeto (site/#nome): só letras minúsculas, números e hífen.
  - A ordem aqui é a ordem no site: o primeiro é o mais novo.
  - O que ficar vazio não aparece no site (sem etiqueta "coming").
  - Projeto sem vídeo não aparece no site. Coloque o link do vídeo e ele volta.
  - Para esconder um projeto sem apagar, escreva a linha: show: no
  - Para tirar um projeto, apague o bloco dele inteiro.
  - Para criar um projeto, copie um bloco, mude o "=== nome" e preencha.
  - Não use o acento grave (a crase invertida, a tecla do lado do 1): ela
    encerra o texto e o site para de ler este arquivo.

  Campos:
  title     nome do projeto
  artist    artista ou artistas
  year      ano
  type      o que você fez (ex.: 3D title, compositing)
  video     link de compartilhamento do Dropbox do clipe final
  video 4K / video 1080p / video 720p
            versões do mesmo clipe, se tiver; aparecem no menu de qualidade
  no vfx    link do Dropbox do mesmo clipe sem VFX (liga o botão No VFX)
  cover     imagem da capa (ex.: assets/ig/memorized.jpg)
  post      link do post no Instagram
  =====================================================================
*/
window.PROJETOS = `
=== dron
title: DRON
artist: La R.O.D
year: 2027
type: VFX · Compositing · Tracking · 3D · AI Compositing · Motion Graphics
video 4K: https://www.dropbox.com/scl/fi/psk5usc9rcztfoa9l4zy2/ROD-DRON-RENDER_FINAL.mp4?rlkey=8k3hiu7tvw1jtki4jmvko8y77&st=ma25aihl&dl=0
video 1080p: https://www.dropbox.com/scl/fi/tjz8ifdrdx1sf0wykn22s/rod-dron-1080p.mp4?rlkey=h9oxx8x5p923twaqt9f8ig6og&st=rnigc6bd&dl=0
video 720p: https://www.dropbox.com/scl/fi/lzc80hudgra4eve62d44i/rod-dron-720p.mp4?rlkey=t9z9w0du2tdjhl8mfppwyr43t&st=9d2z6l5e&dl=0
no vfx: 
cover: assets/uploads/dron-capa-mydeeh94.jpg
post: https://www.instagram.com/p/Dhqt9m9mTH3/

[About the project]
DRON: a project with director Exotics for La R.O.D. His main inspiration was the look of GTA 6, so I built 3D HUDs to make it feel like real gameplay and used Gaussian Splatting on some of the scenes.

This one pushed me from start to finish, and I loved every part of it. Big thanks to Exotics for bringing me in.

[No VFX / With VFX]
no vfx: assets/uploads/dron-antes-mydgss3z.jpg
with vfx: assets/uploads/dron-depois-mydgsu4y.jpg
caption: The director asked me for a 3D title, so I built it in Blender. I matched the lighting to the scene and then refined it with Nano Banana Pro.

[No VFX / With VFX]
no vfx: assets/uploads/dron-antes-mydgszlf.jpg
with vfx: assets/uploads/dron-depois-mydgt1wc.jpg
caption: The director wanted GTA 6 references, so I did the research and built the 3D minimap and the HUDs down to the small details.

[No VFX / With VFX]
no vfx: assets/uploads/dron-antes-mydgt628.jpg
with vfx: assets/uploads/dron-depois-mydgt8af.jpg
caption: I used Blender and After Effects to make 3D weapon models that spin and swap, inspired by the way you switch guns in the GTA 6 store.

[Image]
file: assets/uploads/dron-img-mydgxapf.gif
size: full
caption: I made the explosion with Kling 4.0, tracked it into the shot and added glow and noise to make it more realistic. Then I added the HUDs and raised the wanted stars, as if he had caused the explosion.

[Frames]
file: assets/uploads/dron-img-mydgxif7.jpg
file: assets/uploads/dron-img-mydgxm1v.jpg
file: assets/uploads/dron-img-mydgxotr.jpg
cols: 3
caption: More frames from the video. It was a really creative project that I made together with the director, inspired by GTA 6.


=== memorized
title: Memorized
artist: BabyRu78 x Topoppgen
year: 2026
type: VFX · COMPOSITING
video 4K: https://www.dropbox.com/scl/fi/h96ot4e2nmhc61ltdfydi/BabyRu78-X-Topoppgen-Memorized-Render-_V1.mp4?rlkey=nl8aigo5ooq5rbugib7vhk5kg&dl=0
video 1080p: https://www.dropbox.com/scl/fi/m8chuprjmhqiaybo60zjq/memorized-1080p.mp4?rlkey=x0fkmn82320xrvv778urpem18&dl=0
video 720p: https://www.dropbox.com/scl/fi/2bk15nqnrlggt3v7o5wbx/memorized-720p.mp4?rlkey=sojopgnfdoyoiw87rlra4z4bv&dl=0
no vfx: 
cover: assets/ig/memorized.jpg
post: https://www.instagram.com/p/DgyCKC9FV15/

[About the project]
Memorized: a one-day project with director 1jbvisual. The theme was women hypnotized by the artists, so we added flowers, fire compositing and flash effects.

[No VFX / With VFX]
no vfx: assets/projects/memorized/ba1-before.jpg
with vfx: assets/projects/memorized/ba1-after.jpg
caption: Built the fire environment. I started with AI, which caused a lot of issues, then refined it and matched the color and grain to the music video.

[No VFX / With VFX]
no vfx: assets/projects/memorized/ba2-before.jpg
with vfx: assets/projects/memorized/ba2-after.jpg
caption: I tracked the eye and recreated the reflection. I built the hypnotized-eye effect with shapes, Polar Coordinates and Swirl.

[No VFX / With VFX]
no vfx: assets/projects/memorized/ba3-before.jpg
with vfx: assets/projects/memorized/ba3-after.jpg
caption: Here I worked on the lighting for the TV. I created it with Nano Banana Pro and then tracked it into the scene.

[Image]
file: assets/projects/memorized/img1.gif
size: medium
caption: Fire effect


=== doa
title: DOA
artist: 
year: 
type: 3D title
video: 
no vfx: 
cover: assets/ig/doa.jpg
post: https://www.instagram.com/p/DginDeulR6l/


=== no-hook
title: No Hook
artist: Lil Timm
year: 2026
type: VFX · COMPOSITING
video 4K: https://www.dropbox.com/scl/fi/3fga7y04ljxczcdfw142q/Lil-Timm-No-Hook_Half_prob4.mp4?rlkey=b4lajktkkyk9z7fftardua49t&dl=0
video 1080p: https://www.dropbox.com/scl/fi/j9tpc9yiwiia1u8mmlkz9/no-hook-1080p.mp4?rlkey=i77mum233j0fv6dvybyavf96s&dl=0
video 720p: https://www.dropbox.com/scl/fi/iq5w49v79p8zbmg94uc0m/no-hook-720p.mp4?rlkey=r1fucew5ce8uikvqg5tkegkx4&dl=0
no vfx: 
cover: assets/ig/no-hook.jpg
post: https://www.instagram.com/p/Df-iUO6Gieh/

[About the project]
A music video I edited with Bearish and delivered the same day. It became one of the most popular posts on my account. I went all out on this scene, adding fire environments, flashes and punch-holes.

[No VFX / With VFX]
no vfx: assets/projects/no-hook/ba1-before.jpg
with vfx: assets/projects/no-hook/ba1-after.jpg
caption: I created the fire scenes with Kling 4.0.

[Image]
file: assets/projects/no-hook/img1.gif
size: full
caption: A GIF showing the final result.


=== highhoe
title: HighHoe
artist: nomoreleann
year: 2026
type: VFX · 3D
video 4K: https://www.dropbox.com/scl/fi/4b747fzozccl4a8vuou36/NML_final_v2.mp4?rlkey=0i9pav6hyjfk090y6o3g2pkvk&dl=0
video 1080p: https://www.dropbox.com/scl/fi/c93gqlzw4o4azgar33qe9/highhoe-1080p.mp4?rlkey=m2yf5s715of09rt0l1e4f3dxo&dl=0
video 720p: https://www.dropbox.com/scl/fi/kz7oq0oen4l4qtjsxtdzh/highhoe-720p.mp4?rlkey=tgodl5hresfrkrffi7e15roi9&dl=0
no vfx: 
cover: assets/ig/highhoe.jpg
post: https://www.instagram.com/p/DekkMXTCVZx/

[About the project]
A music video for nomoreleann, done in 3 days. She shared some references and I found new ones. The glitch style is outside my usual work, but I went all in with 3D guns, datamosh, glitches and more.

[No VFX / With VFX]
no vfx: assets/projects/highhoe/ba1-before.jpg
with vfx: assets/projects/highhoe/ba1-after.jpg
caption: I added a 3D gun using Blender.

[Image]
file: assets/projects/highhoe/img1.gif
size: full
caption: I tracked the scene and added a lightning bolt in the sky.


=== ducking-investigation
title: Ducking Investigation
artist: Baccendz Bo x Darichest
year: 2026
type: VFX · COMPOSITING
video 4K: https://www.dropbox.com/scl/fi/bxqehcmix1y795arvdgwq/Ducking-Ivestigation_Edited.mp4?rlkey=fjifqel68ok7o55dat67nsg6w&dl=0
video 1080p: https://www.dropbox.com/scl/fi/6kykwgzm6b8tkslh4ffe3/ducking-investigation-1080p.mp4?rlkey=9k2qjmq51f0izlqy0u3vlljnc&dl=0
video 720p: https://www.dropbox.com/scl/fi/busp4vnmqowgwid2go89p/ducking-investigation-720p.mp4?rlkey=k8bfz4ool8u4k1x9va9u1zvs8&dl=0
no vfx: 
cover: assets/ig/ducking-investigation.jpg
post: https://www.instagram.com/p/DeP27SAiWk8/

[About the project]
Ducking Investigation: a 3-day project with director frogeyevisuals and two artists I've been working with for 3 years. This project redefined my editing style and gave me the chance to pull from a lot of references. I used Blender, Higgsfield, After Effects and SynthEyes.

[Image]
file: assets/projects/ducking-investigation/img1.gif
size: full


=== top-dog
title: Top Dog
artist: IamUnTay
year: 2026
type: VFX · COMPOSITING · IA
video 4K: https://www.dropbox.com/scl/fi/xwlcwa7lu4oq8umhf9jea/IamUnTay-Top-Dog_edited_2.mp4?rlkey=t19nanfaex8ruxyxj1xhoaw68&dl=0
video 1080p: https://www.dropbox.com/scl/fi/d6hkmm9rrzmjwg8yqo04i/top-dog-1080p.mp4?rlkey=p5lb4s3vlt2iobizl7i72psf2&dl=0
video 720p: https://www.dropbox.com/scl/fi/a1gtppvaj3zcjsa0m7am8/top-dog-720p.mp4?rlkey=gf90yheyf2yqmn1cgj06g21gp&dl=0
no vfx: 
cover: assets/ig/top-dog.jpg
post: https://www.instagram.com/p/DcmSjSICQ_e/

[About the project]
Top Dog: a 2-day project with director frogeyevisuals. I went for a style built on freeze frames and mask effects, using SynthEyes, Blender and After Effects. It turned out to be one of my most successful posts.

[Image]
file: assets/projects/top-dog/img1.gif
size: full
caption: I created an effect with Tracery and added a Tesla to the project.


=== why-sneeze
title: Why Sneeze
artist: Baccendz Bo
year: 2026
type: VFX · COMPOSITING · 3D
video 4K: https://www.dropbox.com/scl/fi/3ykhxppbgxqy1zhu2un9u/Baccendz-Bo-Why-Sneeze_Edited.mp4?rlkey=1df5x6otmchxid1f58oayex2j&dl=0
video 1080p: https://www.dropbox.com/scl/fi/40136rlrlbnstxhbyzgyc/why-sneeze-1080p.mp4?rlkey=ekcgfob550754zcuoqxkf4nd6&dl=0
video 720p: https://www.dropbox.com/scl/fi/x29nmnvvgfbp58rxekcd0/why-sneeze-720p.mp4?rlkey=yt9jz4q2yl7rm23b04y626iva&dl=0
no vfx: 
cover: assets/ig/why-sneeze.jpg
post: https://www.instagram.com/p/Db_mPjNiWuU/

[About the project]
Why Sneeze: a project with director frogeyevisuals for Baccendz Bo. The director gave me the video ungraded, which gave me more freedom to work through more takes in less time. It took 4 days to wrap, and I experimented with new effects and lens distortions.

[No VFX / With VFX]
no vfx: assets/projects/why-sneeze/ba1-before.jpg
with vfx: assets/projects/why-sneeze/ba1-after.jpg
caption: I added smoke to this scene, along with extra fog.

[No VFX / With VFX]
no vfx: assets/projects/why-sneeze/ba2-before.jpg
with vfx: assets/projects/why-sneeze/ba2-after.jpg
caption: I added the 3D guns using Blender and SynthEyes, and did the compositing in After Effects.

[Image]
file: assets/projects/why-sneeze/img1.gif
size: full
caption: For the fire scene I used Kling 4.0, but the result looked off. So I composited the AI shot with the real footage, then added lens dirt and a grade to tie it together.


=== barricaded
title: Barricaded
artist: lilkev
year: 2026
type: IA · MOTION · COMPOSITING
video: https://www.dropbox.com/scl/fi/ucmfv6rz2fpxylh12rtzp/BARRICADED_EDITED.mp4?rlkey=7fm0bo6vq206xj4rv1twf117a&dl=0
no vfx: 
cover: assets/ig/barricaded.jpg
post: 

[About the project]
Edited in 4 days for director isonxtdoor, who gave me creative freedom and a few references. Finding my own references was tough, but I went heavy on masking and delivered on time.


=== bodies
title: Bodies
artist: Choppfrm15th
year: 2026
type: IA · VFX · COMPOSITING
video 4K: https://www.dropbox.com/scl/fi/0atynq1hav6jblzg9r47n/Bodies-choppfrm15th.mp4?rlkey=e0dwoapndiq59cxl8673vps22&dl=0
video 1080p: https://www.dropbox.com/scl/fi/vewyh5kw5jjarh0jxywh1/bodies-1080p.mp4?rlkey=4pj5oso6ye3f92dx5dvbn0y97&dl=0
video 720p: https://www.dropbox.com/scl/fi/fo2pko1lfext59916cpzk/bodies-720p.mp4?rlkey=k3p82uq6gz9ncs2zne6r95cfz&dl=0
no vfx: 
cover: assets/ig/bodies.jpg
post: 

[About the project]
A music video I made with onlyupproductions in 2 days. It's a drill edit and became one of my most popular posts. I went for an international drill style, drawing on the work of friends of mine in the scene.

`;
