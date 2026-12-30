# Estilo Curta 3D

Rascunho (2026-11-20).

![O Claude perdido no depósito de arquivos](imagens/curta3d-1.jpg) ![A caixa aberta, com o que tem dentro](imagens/curta3d-2.jpg) ![O mapa aceso entre as caixas](imagens/curta3d-3.jpg) ![O Claude e as três caixas organizadas](imagens/curta3d-4.jpg)

Os quadros acima são do vídeo do graphify ("O Claude não se perde por burrice").

Vídeo só de animação, sobre a voz da pessoa (gravada ou de IA): um **curta num mundo 3D de brinquedo com acabamento de filme**. Tem contorno fino nas peças, fundo desfocado, brilho só no que acende, sombra de contato, cor tratada e uma câmera que nunca para: ela corta entre os blocos, desliza e sacode nos impactos. Cada vídeo é **uma metáfora num mundo de maquete**: no vídeo do `/btw` do Vitório, uma ferrovia de brinquedo num fim de tarde, em que o trem é a conversa e o Claude dirige a locomotiva. Serve bem para vídeo que ensina uma ferramenta ou um conceito em 40 a 70 s.

**Diferente dos outros estilos**, este não passa pelo `montar` do HyperFrames. A cena é montada no three.js e gravada pelo **Remotion**, num projeto próprio em `.projetos/NOME/`, copiado do molde do kit. A voz, a legenda, os efeitos sonoros, a régua de volume, a escuta e o `finalizar` são os mesmos do produto.

## O kit

Fica em `.ferramenta/skill/referencias/curta3d/`:

| Pasta | O que tem |
|---|---|
| `molde/` | O projeto-modelo do Remotion, para copiar para `.projetos/NOME/`. O motor fica em `src/motor/` (não mexa). O vídeo fica em `src/cena.tsx` (aceita JSX, para os cartões), o único arquivo que muda de um vídeo para outro. Ele vem com o exemplo do curta comum; o do Estilo Conversa está em `exemplos/conversa.tsx` (copie por cima do `src/cena.tsx`) |
| `pecas/glb/` | As peças 3D prontas, uma por arquivo |
| `pecas/imagens/` | Uma imagem de cada peça, no acabamento do estilo |
| `pecas/blender/` | `estilo.py`, com a paleta e as ferramentas de modelagem, e `pecas.py`, com o script que gera cada peça do kit |
| `LICENCA-cartoon-3d-short.txt` | O aviso de autoria do código de acabamento (MIT) |

### As peças prontas

Todas em metros, na escala real, com o pivô no chão e a frente para +Z. Na lista, a parte entre parênteses é o nó que mexe ou que recebe texto.

| Peça | Tamanho (L x P x A) | Partes |
|---|---|---|
| `claude` | 1,36 x 0,75 x 1,07 | corpo (`claude_corpo`), olhos (`claude_olhos`), braços (`claude_bracoE/D`), quatro pernas (`claude_perna0..3`) |
| `pessoa`, `pessoa_b` (cabelo comprido) | 0,81 x 0,45 x 1,84 | cabeça, olhos, braços e pernas. Cores que se trocam pelo nome do material: `pele`, `roupa`, `calca`, `cabelo`, `sapato` |
| `computador` | 0,74 x 0,53 x 0,79 | tela (`computador_tela`), teclado e mouse |
| `notebook` | 0,46 x 0,40 x 0,32 | tampa (`notebook_tampa`, gira em x), tela (`notebook_tela`) |
| `celular` | 0,08 x 0,01 x 0,16 | tela (`celular_tela`). Como protagonista, use com escala de 4 a 8 |
| `mesa` | 1,40 x 0,75 x 0,75 | tampo a 0,75 m |
| `caixa_arquivo` | 0,44 x 0,34 x 0,30 | oca: fundo e paredes de 1,5 cm, o lado de dentro mais escuro e o ponto `caixa_conteudo` no fundo (o que vai dentro). Tampa (`caixa_tampa`): a dobradiça é a borda de trás, no alto; rotação x negativa abre para trás (-1,9 fica em pé). Etiqueta na frente (`caixa_face`). A tampa aberta fica atrás da caixa: quem está atrás some atrás dela, então ponha o personagem ao lado, ou abra só uma fresta (-0,45) |
| `caixa_presente` | 0,94 x 0,78 x 0,95 | presente oco, com fundo e o lado de dentro escuro; o ponto `presente_dentro` fica no fundo. A tampa (`presente_tampa`) abre para trás com rotação x negativa (-1,9 fica em pé) |
| `documento` | 0,21 x 0,01 x 0,30 | folha A4 em pé (`documento_face`) |
| `pasta` | 0,32 x 0,03 x 0,26 | etiqueta (`pasta_face`) |
| `cadeado` | 0,36 x 0,17 x 0,54 | haste (`cadeado_haste`: sobe e gira em y para abrir) |
| `lupa` | 0,18 x 0,04 x 0,34 | vidro meio transparente |
| `seta` | 0,98 x 0,14 x 0,48 | aponta para +X; cor `amarelo` |
| `interrogacao`, `exclamacao` | 0,65 de altura, 0,12 de espessura | sinais sólidos, feitos da letra da Inter Black (a da legenda), com chanfro |
| `balao` | 1,60 x 0,32 x 1,31 | balão de mensagem (`balao_face`) |
| `placa` | 1,50 x 0,21 x 1,76 | tábua num poste (`placa_face`) |
| `placa_seta` | 1,29 x 0,20 x 1,80 | placa em seta (`placa_seta_face`) |
| `casa` | 4,62 x 4,00 x 4,30 | porta de 2 m, janelas acesas |
| `predio` | 5,20 x 6,05 x 13,10 | 4 andares, toldo amarelo |
| `locomotiva`, `vagao`, `carrinho` | 1,6 x 3,9 x 2,3 / 1,4 x 2,8 x 0,8 / 1,4 x 1,5 x 1,4 | rodas (`*_roda*`), cabine (`locomotiva_cabine`), carga (`vagao_carga`), bomba (`carrinho_bomba`). Do vídeo do `/btw` |
| `estacao`, `poste`, `alavanca`, `caixote` | | plataforma de 16 m, lâmpada acesa, braço da alavanca (`alavanca_braco`). Do `/btw` |
| `capacete` | 0,88 x 0,88 x 0,33 | casco e aba; vai em cima do Claude, como filho de `claude_corpo`, em y 0,4. Cor trocável: `capacete` (branco = chefe) |
| `prancheta` | 1,10 x 0,73 x 1,17 | mesa de desenho; tampo inclinado (`prancheta_tampo`), planta em `prancheta_face` |
| `esteira` | 3,12 x 0,78 x 0,90 | correia a 0,86 m; as taliscas (`esteira_taliscas`) andam em x de 0 a 0,3 m para dar o movimento; rolos (`esteira_roloE/D`) |
| `bau` | 0,82 x 0,47 x 0,57 | baú de ferramentas; tampa (`bau_tampa`, rotação x negativa abre), ferramentas que sobem (`bau_ferramentas`) |
| `tanque` | 0,92 x 0,92 x 1,54 | o medidor (de limite, de combustível): o líquido sobe e desce com a escala y de `tanque_nivel` (0 a 1); rótulo em `tanque_face` |
| `cracha` | 0,62 x 0,22 x 0,53 | crachá com cordão, para o peito do Claude; texto em `cracha_face` |
| `marcador` | 0,60 x 0,10 x 0,99 | marcador de página (o "salva") |
| `cone`, `cavalete`, `tabuas` | | o canteiro de obra |
| `boneco` | 0,79 x 0,84 x 1,80 | a pessoa de blocos com rosto (Estilo Conversa): olhos e pupilas, sobrancelhas, cílios, boca que abre, sete cabelos, boné, óculos, fone no pescoço, barba e bigode que se ligam pela ficha, e o peito para escrever (`boneco_peito_face`) (`motor/rosto.ts`) |
| `boneco_magro`, `boneco_gordo` | | o boneco magro e o gordo (a ficha escolhe com `corpo`) |
| `boneco_crianca` | 0,87 x 0,93 x 1,21 (sem o cabelo) | a criança de verdade (não o adulto em escala): cabeça grande, rosto redondo, olhos grandes com brilho, nariz e boca pequenos, bochecha, pernas e braços curtos; os mesmos nós e opções do boneco |
| `gato` | 0,90 x 0,75 x 1,40 | gato malhado sentado: íris verde com a pupila em fenda e brilho, focinho claro, nariz rosa, bigodes, orelhas com o lado de dentro rosa, listras, rabo enrolado, patas da frente que gesticulam. Cores pelos materiais `pelo`, `pelo_claro`, `pelo_escuro`, `olho_gato` |
| `gato_cab`, `gato_sentado`, `gato_deitado`, `gato_em_pe` | 0,58 x 0,48 x 0,56 (a cabeça); o gato sentado inteiro tem 1,25 de altura | as malhas do **gato vivo**, que anda, deita, empurra e boceja. Use pela classe `Gato` (`motor/gato.ts`), que monta e anima tudo (ver "O gato vivo"). O `gato` de cima é o que conversa |
| `coruja` | 0,82 x 0,69 x 1,13 | coruja: disco do rosto, olhos enormes de íris amarela, bico (a parte de baixo é a boca), tufos, penas em V no peito, asas que gesticulam. Cores pelos materiais `pena`, `pena_clara`, `pena_escura`, `bico`, `olho_coruja` |
| `robo` | 0,79 x 0,52 x 1,56 | o personagem não humano de exemplo do Estilo Conversa: um robô com a tela do rosto acesa em ciano (olhos, sobrancelhas e boca), braços e antena. Segue o contrato do rosto |
| `claude_rosto` | 1,36 x 0,75 x 1,07 | o Claude com boca (`claude_boca`), olhos felizes (`claude_feliz`) e bochechas (`claude_bochechas`) |
| `parapeito`, `caixa_dagua`, `antena`, `ar_condicionado`, `vaso_planta`, `banco` | | o terraço (a antena tem a luz vermelha acesa) |
| `estante` | 2,42 x 0,63 x 3,20 | estante de depósito: montantes de aço, prateleiras de madeira, viga laranja e caixas de papelão com etiqueta |
| `agente` | 0,87 x 0,48 x 0,92 | robozinho de rosto de tela, para vídeo sobre agentes ou uma equipe de IA. Cor no material `cor_agente`. Use pelo `motor/agente.ts`, que desenha o rosto e encaixa os itens |
| `martelo`, `lapis_agente`, `cartola_agente`, `veu_agente`, `laco_agente` | | os itens do agente (com o `capacete` e a `gravata_borboleta`) |
| `chip_gigante` | 6,0 x 6,0 x 0,66 | chip que serve de palco para os agentes: o topo fica a 0,42 m; a luz de aviso é `chip_luz` |
| `ampulheta` | 0,62 x 0,62 x 1,20 | a areia muda pela escala de `ampulheta_cima` e `ampulheta_baixo`; o fio é `ampulheta_fio` |
| `envelope_convite` | 1,10 x 0,17 x 0,76 | envelope com lacre de coração |
| `mao_funcionario` | 4,04 x 1,59 x 0,70 | mão gigante com a palma para cima; vem da direita |
| `luminaria_pendente` | 0,64 x 0,64 x 1,82 | luminária industrial com a lâmpada acesa (`luminaria_lampada`) e 1,5 m de fio; o pivô fica embaixo da cúpula |
| `arvore_cone`, `arvore_cone_baixa`, `arvore_redonda`, `arvore_redonda_b`, `arbusto`, `arbusto_b`, `pedra`, `pedra_b`, `nuvem`, `nuvem_b` | | a natureza do `/btw`: só para metáfora ao ar livre, e nunca como fundo padrão |

**Feitas no three.js** (`src/motor/pecas3js.ts`), porque são simples ou mudam com o vídeo:

- `chao`: grama com manchas e tufos, plana onde as peças ficam (só para o mundo ao ar livre; ver "O cenário");
- `natureza`: árvores, arbustos e pedras num anel, sem tapar a câmera;
- `nuvens`;
- `caixa`: caixa arredondada de qualquer cor;
- `placaTexto`: cartaz com texto trocável;
- `janela`: janela escura de programa, em 3D, dentro da cena;
- `trilho` e `Caminho`: o trilho e o caminho por onde andam os veículos;
- `Faiscas`, `Confete` e `Poeira`: as partículas do pouso e da comemoração;
- `poca(cor, raio)`: poça, mancha ou pó derramado. `posar(x, z, escala, superficie)` cola o disco na superfície (`{ x0, x1, z0, z1, y }`) e o mantém dentro dela.

**Os agentes** (`src/motor/agente.ts`): `agente(kit, { cor, itens })` cria um, e `posar(f, { p, ry, cara, olhar, bE, bD, itens })` posa a cada quadro. Caras: `normal`, `feliz`, `foco`, `amor`, `canta`, `susto` e `off` (desligado). Dê uma cor (`CORES_AGENTE`) e uma `semente` a cada um, para não piscarem juntos. O Claude continua laranja e sem rosto de tela: os agentes são os outros.

![Os agentes, o chip e a caixa de presente](imagens/curta3d-agentes.jpg)

**Tudo o que abre é oco.** Presente, caixa e baú precisam de fundo e de parede por dentro: caixa montada com blocos fica maciça quando a tampa levanta. Use `caixa_presente`, `caixa_arquivo` ou `bau`, e olhe por cima com ela aberta. O `conferir.mjs` acusa "caixa sem fundo" quando a tampa é feita de blocos.

**Escrever numa tela ou placa:** `escrever(peca, "placa_face", texto("TAREFA GRANDE"))`. O texto não recebe a luz da cena e por isso continua legível com o sol de lado. Para mudar a cada quadro, use `redesenhar(chave, desenho)`, que só redesenha quando a chave muda. A resolução da escrita leva em conta a escala da peça, para a etiqueta de uma caixa aumentada ficar nítida no close. As placas finas `_tela` e `_face` ficam sem contorno (a borda de poucos milímetros virava um tracejado que corria em movimento).

**Escala da peça e achatar:** a peça guarda a escala que recebeu no `peca(kit, nome, { escala })`. Para pôr o achatar e o esticar do `pulo`, do `entra` ou do `achata`, use `escalar(peca, e.escala)`, que multiplica pela escala base. O `peca.scale.set(...e.escala)` apaga a escala base, e a peça volta ao tamanho de fábrica no meio do pulo.

## Como montar um vídeo

1. **O roteiro, a metáfora e o cenário.** Escolha um mundo de maquete que explique a ideia (a ferrovia, uma cidade, um escritório, uma fábrica) e o papel de cada coisa: no `/btw`, trem = conversa, vagão = mensagem, agulha = desviar. Uma metáfora por vídeo. **Escolha o cenário junto com a metáfora** (ver "O cenário", abaixo). Escreva o roteiro com [roteiro.md](../referencias/roteiro.md).
2. **A voz,** em `.projetos/NOME/corte/`:
   - **gravada pela pessoa,** uma voz só: `transcrever brutos/AUDIO.m4a --saida .projetos/NOME/fala` e `cortar brutos/AUDIO.m4a .projetos/NOME/fala/palavras.json --saida .projetos/NOME/corte` (sai o `voz.wav` sem as pausas e o `palavras.json` com o tempo de cada palavra); com personagens (o Conversa), `falas-gravadas` (ver "As vozes", no Estilo Conversa);
   - **de IA:** `python .ferramenta/sistema/editar.py voz .projetos/NOME/texto.txt --saida .projetos/NOME/corte` (ver [voz-de-ia.md](../referencias/voz-de-ia.md); custa créditos, peça o sim). O texto sem `[nome]` no começo usa a voz de `"vozes": {"narrador": {...}}` do `meu-estilo/marca.json` (ou o `"voz"`, se houver).
3. **O projeto.** Copie `.ferramenta/skill/referencias/curta3d/molde/` para `.projetos/NOME/`. Se o projeto ficar fora da pasta do editor, ponha em `"editor"` o caminho dela. No `curta.json`, a `"fala"` já aponta para `corte` (a voz do passo 2, na mesma pasta); ponha as palavras em `destaques` da legenda e, se quiser, a lista de `pecas` (o padrão, `"todas"`, também funciona). Dentro de `.projetos/NOME/`, rode `npm install`. Na primeira vez ele baixa uns 650 MB, e o tempo depende da internet; nas outras, leva uns 20 s, porque usa o cache. O Node já vem com o produto. Para conferir os tipos, use `npm run tsc`: ele roda o `preparar.mjs` antes. O `npx tsc` sozinho, num projeto novo, falha até o primeiro `preparar`, porque falta a pasta `src/gerado/`.
4. **O plano de movimento vem antes da cena.** Escreva `.projetos/NOME/movimento.md` (passo 3 de "Montar" do [EDITAR.md](../EDITAR.md)) antes da primeira linha do `cena.ts`: uma linha por plano, com o que é o principal e os princípios que entram. Sem ele, não comece a animar. Na conferência dos quadros, cada linha dele é conferida no quadro.
5. **A cena** em `src/cena.tsx`. O molde traz um exemplo de curta comum para ler antes de escrever; para o Estilo Conversa, comece pelo `exemplos/conversa.tsx` (dois personagens no terraço, o diálogo, um cartão e a régua). Ela exporta:
   - `cena.construir`: monta o mundo uma vez (chão, natureza, peças, textos);
   - `cena.posar(f)`: diz, a cada quadro, onde está cada coisa, além da câmera, do foco e do desfoque;
   - `PLANOS`: a câmera;
   - `EFEITOS`: os sons;
   - `TITULOS` e `CONTADORES`: o selo do topo;
   - `SEM_LEGENDA`: os trechos sem legenda;
   - no Estilo Conversa, também `CARTOES`, `LEGENDA_Y` e `REGUA` (ver "Estilo Conversa").

   O tempo sai da fala: `q("palavra", n, antes)` é o quadro da n-ésima vez que a palavra aparece, adiantado `antes` quadros. A imagem chega de 0 a 3 quadros antes da palavra. A comparação é da palavra inteira, sem maiúscula nem pontuação ("chama" não casa com "chamada"), e aceita uma sequência (`q("se chama")`). Para ver cada palavra com o número da vez (o `n`), rode `python .ferramenta/sistema/editar.py palavras .projetos/NOME/corte/palavras.json`.
6. **Conferir os quadros:** `node scripts/quadros.mjs 1.2,3.5,6.0` (os segundos do vídeo). Sem `--guias`, os quadros saem em 540 x 960 (metade, mais rápido); com `--guias`, em 1080 x 1920, para ler as faixas em px de verdade. As imagens ficam em `out/quadros/`. A montagem leva uns 30 s, e cada quadro de 5 a 20 s (num cenário com muita peça, como o depósito, 17 quadros levaram uns 7 min). Confira com o `movimento.md` aberto e corrija até ficar bom. Depois do render, `node scripts/folha.mjs` monta a folha de quadros (12 quadros do vídeo inteiro, em `out/folha.jpg`; `--n 18 --colunas 6` muda a grade).
7. **Renderizar:**
   - `node scripts/render.mjs` grava `out/render.mp4` e `out/deixas.json`. Num PC com placa de vídeo, um vídeo de 72 a 78 s leva uns 220 a 240 s num cenário leve (uns 3 s por segundo de vídeo) e uns 330 s no depósito, com muitas peças e luzes (uns 4,5 s por segundo);
   - `--rascunho` grava em metade do tamanho, mais rápido;
   - `--ate 12` grava só os 12 primeiros segundos e diz quantos segundos de render levou cada segundo de vídeo (para testar um cenário);
   - o progresso sai no terminal e em `out/progresso.txt` (para quem roda em segundo plano).
8. **Escutar:**
   - `node scripts/render.mjs --sem-efeitos --rascunho` grava `out/sem.mp4` (a escuta só usa o áudio, então o rascunho, em metade do tamanho, serve: o áudio sai alinhado com o do render cheio, conferido no vídeo do graphify);
   - depois, da pasta do editor, `python .ferramenta/sistema/editar.py escutar .projetos/NOME/out/sem.mp4 .projetos/NOME/out/render.mp4 .projetos/NOME/out/deixas.json`.
9. **Conferir antes de mostrar** (a seção abaixo): `node scripts/conferir.mjs` e a lista, nas folhas que ele monta. **A primeira versão que alguém vê já passou por ela.**
10. **Finalizar:** `python .ferramenta/sistema/editar.py finalizar .projetos/NOME/out/render.mp4`. A versão para a pessoa assistir sai em `versoes/NOME-vN.mp4`; aprovada, `aprovar` leva para `editados/`.

Para ver o vídeo no navegador enquanto cria, use `npm run studio`.

## Conferir antes de mostrar

**Antes da primeira linha da cena, escolha o visual com estas quatro respostas** (vídeo do limite, 2026-12-04: três versões e o dia inteiro, porque o teste 1 errou no visual e não no movimento):

1. **O lugar:** um cômodo à noite com luz de cena (o `quarto`, o `terraco`) e o fundo bem desfocado (`cInf` de 12 a 16). Nem o cômodo claro e lavado, que deixa as cores mortas, nem o estúdio vazio, que parece inacabado.
2. **Os elementos de cada plano:** no máximo três coisas, as que a frase cita. O que não está na frase sai do quadro ou nem entra.
3. **O tamanho:** cada objeto que importa tem pelo menos 250 px no lado maior. Se não cabe grande, troque o objeto (um botão, uma placa), em vez de pôr um gigante na frente.
4. **A ação:** a metáfora mostra a coisa acontecendo de verdade (o bloco passa pelos olhos de quem lê) e se mexe pelo menos a cada 4 ou 5 s.

Monte esses planos primeiro e olhe uma folha de quadros (`quadros.mjs` + a folha) contra as quatro respostas, antes de animar o resto.


A primeira versão do vídeo do graphify voltou com dezenas de correções do dono e do revisor. Cada uma virou regra: o que dá para medir, o `conferir.mjs` mede e reprova; o que precisa de olho tem critério com número e é conferido nas folhas, **frase por frase do roteiro**, antes de entregar. Entregar sem passar por aqui é entregar o rascunho.

**1. A conferência automática.** `node scripts/conferir.mjs`, antes do render e de novo depois dele (com `out/render.mp4` e `out/sem.mp4`). Sai com erro e diz o quê quando:

- **um texto na tela entra antes da frase que fala dele.** Vale para título, subtítulo, contador e cartão: cada palavra do texto que a fala diz precisa já estar na frase em curso (ou numa anterior). O título do gancho (no quadro 0) pode adiantar o tema; o resto, não. No graphify, "151 mil estrelas no GitHub" aparecia no primeiro segundo, 8 s antes de o GitHub ser dito;
- **o mesmo dado aparece em dois textos** (o número no subtítulo do gancho e de novo no contador). Um dado aparece uma vez, quando é dito;
- **o vídeo segue mais de 0,7 s depois da última palavra.** O motor já corta 0,5 s depois (`FIM` em `tempo.ts`): o fim é um respiro, não o personagem parado balançando;
- **a cena não tem cenário trabalhado:** não usa `terraco`, `deposito` nem `estudio` e não descreve o próprio numa linha `// cenário: ...`; ou usa o chão de grama e a natureza sem dizer `// cenário: ao ar livre, ...` e por quê;
- **uma peça aumentada perde a escala:** `peca.scale.set(...)` numa peça criada com `escala`, sem multiplicar pela escala dela (use `escalar`). Ele pega a peça guardada numa variável; peça dentro de lista, confira o tamanho na folha. No graphify, as folhas do PDF saíram com 30 cm de altura, em vez de 80;
- **um efeito sai mudo** (AUSENTE na escuta);
- **sai da régua do Estilo Conversa** (com `REGUA` exportada): olhos de quem fala fora de 700 a 1000 px, olhos atrás do cartão, legenda em cima da boca ou abaixo de 1560 px;
- **um cartão está vazio** 0,4 s depois de entrar, **transborda** o vidro ou **desce além de 930 px**; e a base medida de cada cartão vai para `out/bases.json` (se ela mudou, renderize de novo);
- **um símbolo ou emoji** está no código da cena (★, ✕, ✓);
- **o tremido passa de 4,0** nos segundos dados em `--tremido`.

Ele também imprime as frases da fala, numeradas, e as **enumerações** que achar ("o seu código, os documentos e até os PDFs"), e monta duas folhas a partir do render:

- `out/conferir-frases.jpg`: um quadro no meio de cada frase, com o número dela;
- `out/conferir-itens.jpg`: um quadro logo depois de cada item de cada enumeração.

**2. A lista, nas folhas.** Com o roteiro aberto, frase por frase da `conferir-frases.jpg` (e, para cada plano com dúvida, `node scripts/quadros.mjs SEGUNDOS --guias` em tamanho cheio):

- **O cenário parece acabado e tem cara de lugar?** Fundo que fecha o quadro, luz de cena com a fonte à vista, chão com textura. Nada de triângulo duro de luz, nem peça com cor errada (a cúpula de aço saiu azul).
- **O que a frase diz está na tela, no centro, enquanto ela é dita?** O principal da frase ocupa o meio do quadro (entre 20% e 80% da largura), e a ação dele (a caixa que abre, a placa que cai) acontece onde se vê, não na borda.
- **Cada item de uma enumeração tem o seu elemento** (na `conferir-itens.jpg`): um por item, um de cada vez no destaque, com pelo menos 250 px no lado maior (de 1080), texto dele legível no celular, e a caixa ou a origem dele abrindo no quadro. No graphify, o "documentos" saiu de uma caixa na borda e o PDF tinha 60 px.
- **O protagonista se lê?** No plano aberto, o Claude com pelo menos 90 px de altura; em nenhum plano ele (ou uma placa, ou o texto de uma peça) sai cortado pela borda nítida; os olhos entre 700 e 1000 px nos planos de personagem.
- **Nada cobre o rosto:** tampa aberta, placa, item no ar, cartão. Quem fica atrás de uma caixa que abre fica na diagonal, ou a tampa abre só uma fresta.
- **A faixa de cima e a de baixo estão livres:** nada importante acima de 220 px, nos 150 px dos lados, nos 120 px da direita, nem nos 380 px de baixo (`--guias`).
- **O texto 3D está nítido e parado:** etiqueta, placa e tela de perto sem borrão (o foco do plano no texto, ou entre o texto e o personagem) e sem tracejado correndo na borda. **O tremido tem número:** `node scripts/conferir.mjs --tremido 12.5,30` mede 12 quadros seguidos a partir de cada segundo dado (a diferença de cada quadro para a média do anterior e do seguinte, de 0 a 255) e reprova acima de **4,0**. Meça em planos parados ou lentos, sem corte no meio: câmera rápida sobe o número sozinha (a grua do graphify deu 5,7 sem nada piscar). Os vídeos aprovados ficaram entre 0,6 e 3,1.
- **Nada atravessa nada:** em cada queda, pouso e encaixe, a peça termina apoiada na superfície (chão, tampo, prato ou outra peça), e o caminho não passa por dentro de nenhuma outra. Um quadro de close em cada pouso, com a superfície à vista.
- **Nada flutua:** poça, mancha, pó e rótulo ficam colados na superfície, sem passar da borda dela (`poca()`); peça deitada fica na altura do raio dela.
- **A silhueta do personagem está limpa:** em cada plano, nada do fundo encosta no contorno da cabeça ou sai dela. O fio da luminária já virou antena no chapéu do Claude.
- **Cada peça nova se reconhece de perto:** a `vitrine.mjs` de toda peça nova vai junto com a folha, e cada peça é conferida no close. Tem as partes que a definem? Tem algum detalhe raso? (O `blender.mjs` já reprova o raso.)
- **A tela de programa é a da ferramenta:** o comando, a saída e o endereço copiados da ferramenta real, e cabendo na janela (nada cortado no meio da palavra).
- **O som:** todo contato soa; o whoosh dos cortes se ouve; nenhum efeito AUSENTE; os FORA da escuta são só de sons que se sobrepõem (confira ouvindo o trecho).
- **O pedido na tela sai inteiro:** quando um texto se digita com a fala, tire um quadro do fim do cartão e leia até a última palavra. Num vídeo, a última ("aprovar") nunca aparecia, porque o fim do texto era buscado pelo quadro adiantado do `q()`, e caía na palavra anterior: busque a palavra pelo índice.
- **Objeto que troca no mesmo enquadramento pede corte de verdade,** com outro ângulo ou distância. Trocar uma peça por outra com a câmera no mesmo lugar parece falha.
- **O fim:** a última palavra, um respiro curto e o corte.

Só depois disso o vídeo vai para o `finalizar` e para quem pediu.

**O que já deu errado e onde ficou a regra** (dos dois testes às cegas, do curta do graphify e da conversa do ECC, e dos testes 1 a 4 do graphify):

| O que aconteceu | Agora |
|---|---|
| Etiqueta da caixa borrada no close | o motor: o `escrever` sobe a resolução com a escala da peça; a lista: foco no texto |
| "?" quebrado (gancho e ponto soltos) | o kit: "?" e "!" sólidos, da fonte |
| Tracejado correndo na borda da placa e da etiqueta | o motor: `_face` e `_tela` sem contorno; a lista: 12 quadros seguidos |
| Caixa aberta sem fundo | o kit: caixa oca, com fundo, interior escuro e `caixa_conteudo` |
| Campo verde como fundo | o `conferir.mjs` reprova; o kit tem três cenários prontos |
| Olhos tortos depois do `tonto` | o motor: cada quadro calculado do zero |
| Texto sem `[nome]` sem voz | o `voz.py` usa `vozes.narrador` |
| `q("chama")` casando com "chamada" | o motor: palavra inteira |
| Squash apagando a escala da peça | o motor: `escalar`; o `conferir.mjs` reprova o `scale.set` |
| Aceno invisível | o motor: o braço cresce e sobe |
| Pulo e pouso somados (panqueca) | o motor: limite de 30% |
| Subtítulo batendo no contador | o motor: o contador desce com `sub` |
| `npx tsc` falhando no projeto novo | `npm run tsc` |
| Guia sem imagem, sem tempo de render, sem folha | o guia e o `folha.mjs` |
| Tampa cobrindo a boca do Claude | a lista: nada cobre o rosto |
| Claude pequeno nos planos abertos | a lista: 90 px no mínimo |
| Claude cortado na borda no navegador e no computador; placa cortada | a lista: nada nítido cortado |
| Whoosh mudo, tampa baixa, clique ausente | o `conferir.mjs` roda a escuta e reprova AUSENTE; a lista: todo contato soa |
| Cones de luz em triângulo; cúpula azul | o kit: `volumeDeLuz` e a cúpula esmaltada; a lista: cenário acabado |
| Dado antes da fala e repetido | o `conferir.mjs` reprova |
| Item da enumeração sem elemento, pequeno ou na borda | o `conferir.mjs` acha a enumeração e monta a folha; a lista: um elemento por item, 250 px, no centro |
| Fim com o personagem balançando | o motor corta 0,5 s depois; o `conferir.mjs` reprova mais de 0,7 s |
| Guia com a `FICHA_VITORIO` de "topete" (o código usa `"padrao"`) | o guia |
| Guia mandando exportar `CARTOES` num `cena.ts`, que não aceita JSX | o molde: `src/cena.tsx` |
| Sem exemplo de conversa; altura dos olhos achada no `pecas.py` | o molde: `exemplos/conversa.tsx`; o motor: `ator()`, `ROSTO`, `TAMANHO` |
| `tamanho` padrão cortando o close (Claude 0,8, boneco 0,6) | o motor: `TAMANHO` (1,15 e 0,74) |
| Close empurrando até os olhos a 1150 px e a legenda em cima da boca; regra do cartão brigando com a dos olhos | o motor: empurrão com limite e a régua (olhos de 700 a 1000, abaixo do cartão, boca acima da legenda); o `conferir.mjs` reprova pela `REGUA` |
| Base do cartão chutada (840) descendo os rostos à toa | o `conferir.mjs` mede a base de verdade (`out/bases.json`) e o motor usa |
| Cartão entrando vazio (o "ECC" 1,2 s sem conteúdo) | o `conferir.mjs` reprova cartão vazio 0,4 s depois de entrar |
| Conteúdo do cartão passando da borda (a grade do "O valor do ECC" por cima do Claude) | o motor: o `Cartao.tsx` encolhe o conteúdo até caber; o `conferir.mjs` reprova o que fica fora do vidro |
| Cartão fantasma (quase transparente, com os fios atrás se lendo) | o motor: vidro a 94-96% e entrada e saída em 3 quadros |
| Comando cortado na `JanelaTerminal` | o motor: a fonte encolhe até a linha caber, e quebra abaixo de 20 px |
| ★ e ✕ na fonte do sistema | o motor: `Estrela`, `Xis`, `Certo`; o `conferir.mjs` reprova o caractere |
| Tremido sem número | o `conferir.mjs --tremido`: limite de 4,0 em 255 |
| `EDITAR.md` mandando o snapshot do HyperFrames no Curta 3D | o `EDITAR.md` |
| `quadros.mjs` em dois tamanhos sem aviso | o `quadros.mjs` e o guia: 540 x 960 sem `--guias`, 1080 x 1920 com |
| Render em segundo plano sem progresso | o `render.mjs`: `out/progresso.txt` |
| Claude vinho e escuro no terraço à noite | o motor: `claudeProprio` no `LOOKS.noite` |
| Conversa presa ao boneco do dono com o Claude | o guia pergunta quem conversa; o exemplo troca os dois lados (`A`, `B`); fichas novas (cabelo comprido, coque, cacheado, cílios, criança) |
| Só o robô de personagem não humano; o cacheado era uma nuvem de esferas; um corpo e uma roupa só; a criança era o adulto em escala | o kit: `gato` e `coruja` com o contrato do rosto e o pelo que não tremula (medido); o cacheado com calota e cachos em mola; `corpo`, `altura`, seis roupas de cima, três de baixo e quatro calçados na ficha; a `boneco_crianca` com proporção de criança; o `rostoDoBoneco` leva tudo isso para a régua |
| Gordo quase igual ao médio; apontar que de frente parece só levantar o braço | o kit: `boneco_magro` e `boneco_gordo` (barriga fundida na roupa, rosto cheio ou fino, botões e zíper na curva); o motor: o apontar na diagonal, com o dedo, a cabeça, o corpo e o olhar virando para lá |
| Estúdio nunca testado: o rosto estourado de branco no close e uma linha clara no horizonte | o kit: o halo do fundo saiu da frente do personagem, a principal e o look baixaram, e o chão e a parede viraram uma superfície só; testado numa conversa |
| Só três cenários prontos | o kit: `escritorio`, `quarto`, `cafe` e `salaDeAula`, cada um testado numa conversa e com o Claude andando, e o `render.mjs --ate` para medir o tempo de um trecho |
| Personagem não humano parado, sem gesto | o motor: o `animarRosto` faz `aponta`, `maos`, `aceno` e `ombros` com o braço, a pata ou a asa |
| Personagem não humano sem jeito de entrar na régua | o motor: o contrato do rosto (`animarRosto`, `registrarRosto`), e o `dialogo()` recusa ator sem as alturas; o `robo` de exemplo |
| Blender descoberto só quando o vídeo pede peça nova | o `verificar` confere o Blender (opcional) e o `blender.mjs` usa o mesmo caminho |
| Face de texto deitada (o topo de uma tecla) sem o texto: o `escrever` desenha na frente da caixa da face, e a face girada no Blender sai com a caixa fina na vertical (vídeo "Esc duas vezes", 2026-11-24) | o guia: face de texto sempre em pé, virada para -Y; texto no topo vai num plano próprio do three.js, deitado em cima da peça |
| Material de peça nova com o nome de um material do kit (`robo`) saiu com a cor do kit, branco e preto (vídeo "Esc duas vezes") | o guia: material de peça nova com nome próprio, que não exista na paleta nem em outra peça |
| `q("Ou", 1)` caiu no "ou" do meio de uma frase: a busca ignora maiúscula, então "Ou seja" era o segundo "ou" (vídeo "Esc duas vezes") | o guia: confira o `n` de toda palavra comum com o `editar.py palavras` antes de usar |
| Tracejado nas portas dos armários e pontinhos nas listras do pano, em peças novas. Vinham de um painel de 1 a 2 cm colado na porta, de tiras finas coladas no pano, da janelinha do forno e do recheio do bolo, quase com o mesmo raio da massa. A regra do tracejado (do graphify) já existia e não segurou (vídeo "Esc duas vezes", teste 1) | o kit: material com nome `tinta_*` fica **sem contorno** (vão de porta, janelinha, boca do fogão, faixa: só a cor aparece); o `blender.mjs` reprova o **degrau raso** (parte encostada noutra que avança de 0,4 a 10 cm sobre ela, em mais de 0,02 m²), e a peça só sai com `--aceitar-raso`. Listra de pano feito no three.js vai pintada na textura. Ver "Por que a regra do tracejado falhou", abaixo |
| O bolo que desaba entrou dentro da bancada: a pose final era chutada (um deslocamento e um giro), sem conta de apoio (vídeo "Esc duas vezes") | o guia: queda termina **apoiada**, com a altura calculada pelo ponto mais baixo da peça girada contra a superfície (chão mais o raio, topo mais o canto), e o caminho não passa por dentro de nada; a lista: close de cada pouso |
| A mancha roxa flutuava e passava da borda do balcão (vídeo "Esc duas vezes") | o motor: `poca(cor, raio)` cola o disco na superfície e o puxa para dentro dela; o `conferir.mjs` reprova disco deitado montado à mão na cena |
| O fio da luminária saindo do chapéu do Claude, como uma antena (vídeo "Esc duas vezes") | a lista: a silhueta do personagem contra o fundo, em todo plano; nenhum fio, poste, quina ou borda de peça encostando na cabeça ou saindo dela; luminária e poste nunca em cima de onde o personagem fica |
| A panela do fogão era um cilindro vermelho liso: "parece um queijo" (vídeo "Esc duas vezes") | a lista: peça reconhecível de perto, com as partes que a definem (a panela: borda, alças, tampa com pegador); toda peça nova passa pela `vitrine.mjs`, e a imagem vai junto com a folha |
| Rótulo plano num pote redondo, com as pontas soltas no ar (vídeo "Esc duas vezes") | o guia: rótulo estreito e afundado na curva, com as pontas a menos de 5 mm da superfície |
| Filete tracejado no vão entre duas portas de armário, num close (Esc Esc, teste 2) | o `blender.mjs` reprova o **vão estreito** (partes com a frente alinhada e 2 mm a 4 cm de espaço entre elas); peças separadas na cena ficam encostadas ou a 15 cm ou mais |
| Tela de celular aumentado (escala 10) com as letras espremidas e os círculos em ovo: o `escrever` cortava largura e altura em 2048 px cada uma, e a tela comprida virava um quadrado esticado (vídeo do Muse, 2026-12-04) | o motor: o limite de 2048 px vale para o lado maior, com a mesma proporção nos dois (`kit.ts`); a lista: tela de perto com menos itens e letra grande, que se leia no celular |
| Linhas pretas por cima do desenho de um cartão feito no three.js: a placa com o desenho, solta 2 mm na frente da caixa e fora do contorno, deixava passar o contorno das peças de trás (vídeo do Muse) | o guia: desenho em cartão do three.js vai na própria face da caixa (material por face), sem placa solta por cima |
| Personagem com rosto em cena de boca fechada enquanto a voz narra: a regra já existia e escapou (vídeo do Muse, 2026-12-04: "parece que não faz sentido ele estar ali") | a lista: personagem com boca em cena, com a narração tocando, fala ele mesmo (`quem: "narrador"`) |
| Cômodo claro com a luz estourando em cima e o resto sem cor; plantas, lousa, medidor, caixa, papéis e personagem no mesmo quadro: "fica muito confuso visualmente" (vídeo do limite, 2026-12-04) | a lista: cada plano mostra só o que a frase pede, e o resto sai de cena ou nem entra; cenário com cor viva e contraste (um cômodo à noite, com luz de cena) e o fundo bem desfocado, e não o cômodo claro e lavado. Tirar o lugar não resolve: o estúdio vazio ficou "com cara de vídeo incompleto" |
| A lupa passando pela pilha "lendo o vento" e sumindo do nada (vídeo do limite) | a lista: a ação mostra a coisa de verdade (o bloco passa pelos olhos de quem lê), e todo elemento sai com movimento, nunca some |
| Cartão de crédito e folhinha pequenos demais para o celular (vídeo do limite) | a lista: objeto que importa tem pelo menos 250 px no lado maior; se não cabe grande, troque por outro elemento (um botão, uma placa) em vez de pôr um gigante na frente |
| Plano parado por 10 s com o Claude e a caixa (vídeo do limite) | a lista: nenhum plano parado mais de 4 a 5 s; troque o ângulo ou ponha o personagem para agir |
| Uma faixa clara que passa pelo personagem e pelo chão quando abre o plano dos dois, mudando a cor dele (depósito, vídeo do subagente, Estilo Conversa, 2026-12-09). **Sem solução:** a área da sombra (44 m), a luz fixa por plano (`luzDe`), a oclusão de ambiente menor (`aoRaio`) e tirar uma luz pontual quente da frente não resolveram, e o vídeo saiu com ela | causa desconhecida ❓. Próxima vez: extrair do MP4 final todos os quadros seguidos do trecho apontado, sem pular nenhum, e achar a faixa neles antes de mexer em qualquer coisa. Quadros soltos de `quadros.mjs` não a mostraram |

### Por que a regra do tracejado falhou (e o que mudou)

Depois do graphify, a regra ficou assim: "linha fina de enfeite sai ou fica grossa e estável". O motor tirava o contorno das `_face` e `_tela`, e o tremido era medido em quadros seguidos. No vídeo "Esc duas vezes", o tracejado voltou nas portas dos armários e no pano do menu, por três motivos:

1. **A regra descrevia o sintoma, e a causa estava no contorno.** O contorno (`fx/ink.ts`) desenha um salto de profundidade a partir de 1% da distância da câmera e só o deixa cheio a 3%. De 3 a 8 m, isso dá um degrau de 3 a 24 cm, e é nessa faixa que fica uma porta saliente, um painel ou uma listra colada. A linha sai pela metade, picotada e correndo. Detalhe ainda mais fino também não escapa: o lado de 2 mm de uma faixa tem a normal virada, e a "dobra" (crease) pisca nele. No teste 2, com a porta de 4 cm afastada 2 cm, o tracejado continuou. Com a faixa rente de 2 mm, também.
2. **O motor só protegia as faces de texto.** Painel, listra e janelinha não terminam em `_face`, e ficaram com contorno.
3. **O tremido não enxerga o tracejado.** Ele mede a média do quadro inteiro, e uma linha de poucos pixels piscando não move o número: as portas deram de 1,8 a 3,9, abaixo do limite. Medido por blocos de 24 px, ele acusa qualquer movimento e não separa o tracejado. Além disso, o tremido só rodava nos segundos escolhidos à mão, e nenhum deles era da bancada.

**O que mudou:**

- **A pintura:** material com nome `tinta_*` fica sem contorno (`kit.ts`, como as faces de texto). Vão de porta, janela de forno, boca de fogão e faixa viram uma placa rente com esse material, e só a cor aparece. Conferido no teste 2: as linhas das portas saem cheias e paradas.
- **A conferência foi para a origem, onde o erro é exato.** O `exportar` do Blender mede cada parte e acusa o degrau raso (`RASO peça: parte avança N mm sobre outra`): uma parte encostada noutra (a menos de 3 cm), menor que ela, que avança de 0,4 a 10 cm numa área de mais de 0,02 m². O `blender.mjs` reprova. Ficam de fora a pintura, a peça pequena (puxador, botão), a camada do mesmo tamanho empilhada (o recheio do bolo) e o vizinho do mesmo tamanho (um livro ao lado do outro).
- **O close peça por peça:** a `vitrine.mjs` de cada peça nova vai para a folha.

As peças do kit também passam pelo `exportar`. A xícara do kit acusou o café, o disco do líquido rente dentro dela: ou ele vira `tinta_`, ou a xícara fica longe da câmera.

## O cenário

**O campo verde não é o padrão.** Cada vídeo escolhe um cenário trabalhado, que sirva à metáfora e tenha cara de lugar: o Claude perdido entre os arquivos do projeto pede um depósito de arquivo enorme, e não um gramado com caixas. Campo liso com céu azul só quando a metáfora é mesmo ao ar livre (a ferrovia do `/btw`), e mesmo assim com a natureza, o chão com manchas e a luz de fim de tarde.

Prontos, em `src/motor/cenarios.ts`, cada um com o seu look:

| Cenário | Look | Serve a | O que tem |
|---|---|---|---|
| `terraco(kit, { livre })` | `LOOKS.noite` | conversa, noite, cidade | piso de cimento com rejunte, mureta, caixa d'água, antena, condensadoras, vasos, banco, cordão de lâmpadas com luz de verdade, a cidade acesa embaixo e a lua |
| `deposito(kit, { livres, luzes })` | `LOOKS.interior` | perdido no meio de muita coisa, arquivo, memória, estoque, contexto | galpão escuro com estantes de 3,2 m cheias de caixas em corredores, luminárias penduradas (cúpula esmaltada escura) com um volume de luz macio descendo delas (`volumeDeLuz`: some nas bordas e no comprimento, sem silhueta de triângulo), poeira no ar dentro da luz, vigas, piso de concreto com faixa amarela em volta de cada área livre. `livres` são as áreas abertas ({p, r}) onde a história acontece; cada ponto de `luzes` ganha uma luminária que ilumina de verdade. Devolve `{ grupo, posar }`: chame `posar(f)` a cada quadro (a poeira). Na cena, `aoRaio: 0.6` |
| `estudio({ cor, corRecorte })` | `LOOKS.estudio` | apresentar uma coisa só: um produto, um objeto, um número; uma conversa sem lugar, focada | fundo infinito escuro em degradê (o chão e a parede são uma superfície só, sem emenda), o círculo de luz no chão, a principal de estúdio com sombra, o recorte colorido por trás e o halo no fundo |
| `escritorio(kit, { livres, hora, parede, quadro })` | `LOOKS.escritorio` | trabalho, empresa, cliente, produtividade, reunião | porcelanato, lambri de madeira, janelas com a cidade (`hora`: dia ou tarde), o quadro branco escrito (`quadro`: o desenho), mesas com monitor (Claude Code ou gráfico) e notebook, cadeiras, estante de livros, plantas, luzes no teto |
| `quarto(kit, { livres, led, parede, poster })` | `LOOKS.quarto` | quem trabalha com IA em casa, de noite; projeto pessoal, criador | piso de madeira, parede escura, a mesa com o monitor aceso e a cadeira gamer, a cama ao fundo, a fita de LED com luz de verdade (`led`: a cor), prateleiras com livros e o Claudinho, o pôster, a janela com a cidade à noite |
| `cafe(kit, { livres, hora, parede, cardapio })` | `LOOKS.cafe` | conversa leve, atendimento, pequeno negócio, encontro | piso de madeira escura, tijolinho, o balcão de mármore com a máquina de espresso e as xícaras, o cardápio de giz (`cardapio`), luminárias pendentes quentes, mesinhas com cadeiras e xícaras, banquetas, janelas com a tarde |
| `salaDeAula(kit, { livres, quadro, texto })` | `LOOKS.sala` | explicar, ensinar, aula, curso, iniciante | piso de madeira, a barra de cor nas paredes, a lousa verde ou o quadro branco (`quadro`) com a aula escrita (`texto`), a mesa do professor com notebook, as carteiras, as janelas com o dia, cartazes, o mural, o relógio e a estante |
| `oficina(kit, { tela })` | `LOOKS.oficina` | erro, conserto, construir, algo que quebrou | oficina mecânica à noite: parede de bloco em duas cores, piso de cimento com manchas de óleo, a bancada com o painel de ferramentas e o monitor (`tela`: o desenho) no centro, o carro de capô aberto à esquerda e, à direita, o portão de enrolar meio aberto para a rua azul e molhada, com chuva; luminárias quentes. Devolve `{ grupo, monitor, posar }`: chame `posar(f)` a cada quadro (a chuva e a poeira). Na cena, `aoRaio: 0.6`. Nada do cenário faz sombra do sol, para nenhuma passar pelos personagens |
| `cartorio(kit, { letreiro, senha })` | `LOOKS.cartorio` | contrato, documento, papelada, burocracia, PDF, espera | cartório antigo no fim da tarde: parede verde com lambri de mogno, piso xadrez, vigas no teto, o balcão de mármore com carimbos, processos e a luminária de banqueiro no centro, o letreiro (`letreiro`) e o painel de senha (`senha`: o número e o guichê); à esquerda, a janela dourada, os arquivos de aço e a fila; à direita, as estantes de livros de registro. Devolve `{ grupo, posar }`: chame `posar(f)` a cada quadro (a poeira). Na cena, `aoRaio: 0.6`. Nada do cenário faz sombra do sol. No plano dos dois sem cartão, o selo do título bate no letreiro: tire o título nesse plano |
| `escola(kit, { texto })` | `LOOKS.escola` | prova, lição de casa, ler, estudar, ensinar, quem não fez o dever | sala de aula antiga, de manhã: parede azul-petróleo com lambri de madeira, piso de taco, vigas no teto, a lousa larga escrita a giz (`texto`: o desenho) com a mesa do professor no centro; à esquerda, a janela com o dia e as carteiras; à direita, as estantes de livros, o mapa, os cartazes e mais carteiras. É a `salaDeAula` com mais acabamento: prefira esta numa conversa. Devolve `{ grupo, posar }`: chame `posar(f)` a cada quadro (a poeira). Na cena, `aoRaio: 0.6`. Nada do cenário faz sombra do sol. No plano dos dois, a cabeça do personagem da esquerda cobre a metade esquerda da lousa, e o cartão cobre o alto dela: escreva o texto à direita |
| `consultorio(kit, { letreiro, raioX })` | `LOOKS.consultorio` | saúde, clínica, diagnóstico, ficha do cliente, memória, histórico, o que ficou anotado | consultório médico à noite: parede azul-lavanda com azulejo, piso de ladrilho, o armário cheio de prontuários no centro com o letreiro (`letreiro`); à esquerda, a janela com persiana, a maca e o biombo; à direita, a caixa de raio-x acesa (`raioX`: o desenho; o padrão é o raio-x do Claude com uma pasta dentro), o quadro de letras, a balança e o esqueleto. Devolve `{ grupo, posar }`: chame `posar(f)` a cada quadro (a poeira). Na cena, `aoRaio: 0.6`. Nada do cenário faz sombra do sol. No plano dos dois, o letreiro fica atrás do cartão: com cartão de menos de 366 px de conteúdo, uma beirada dele aparece embaixo |
| `conveniencia(kit, { letreiro, hora })` | `LOOKS.conveniencia` | o que funciona sem parar, automação, servidor, atendimento, venda, madrugada | loja de conveniência 24 horas, de madrugada: parede petróleo com as faixas da loja, piso xadrez, a geladeira de bebidas acesa no centro com o letreiro (`letreiro`); à esquerda, a vitrine com o neon "24h", a gôndola de salgadinhos e o freezer; à direita, o relógio (`hora`), o cardápio aceso e o balcão com o caixa, a estufa de coxinhas e a raspadinha. Devolve `{ grupo, posar }`: chame `posar(f)` a cada quadro (a poeira e o neon). Na cena, `aoRaio: 0.6`. Nada do cenário faz sombra do sol. No plano dos dois, o letreiro fica atrás do cartão, e aparece nos planos sem cartão |
| `barbearia(kit, { letreiro, precos })` | `LOOKS.barbearia` | escolher, cortar gasto, tirar o que sobra, mudar o visual, conversa de cadeira | barbearia no começo da noite: parede azul-marinho com azulejo até a cintura, piso xadrez, a bancada com frascos e toalhas, os dois espelhos com lâmpadas e o letreiro aceso no centro (`letreiro`); à esquerda, a vitrine, o poste listrado que gira e a segunda cadeira; à direita, a tabela de preços (`precos`), o banco de espera e a planta. Use com `aoRaio: 0.6` e chame `posar(f)` |
| `restaurante(kit, { letreiro })` | `LOOKS.restaurante` | relação, término, encontro, negociação, conta, preço, escolha entre dois | restaurante à luz de velas: parede verde-garrafa com lambri de nogueira, piso em espinha de peixe, a adega acesa com o letreiro no centro (`letreiro`); à esquerda, a janela com cortina de veludo e uma mesa posta; à direita, os quadros, outra mesa e a planta. As velas do fundo tremem. Use com `aoRaio: 0.6` e chame `posar(f)` |
| `cinema(kit, { tela, fila })` | `LOOKS.cinema` | assistir, curso, aula, vídeo, filme, tutorial, lançamento | sala de cinema vazia: fileiras de veludo vermelho que sobem em degraus com fita de luz, paredes de tecido azul-escuro, a janela da projeção no alto, com o feixe e a poeira; do lado da câmera, o telão (`tela`: o desenho, no quadro f), que aparece num plano por trás deles. A luz da projeção acende no começo do vídeo. Use com `aoRaio: 0.6` e chame `posar(f)` |
| `festa(kit, { neon })` | `LOOKS.festa` | comemoração, casamento, união, lançamento, resultado, convite, parceria | salão de festa de casamento à noite: parede ameixa com molduras, cortina de luzinhas, o arco de flores com o neon (`neon`, padrão "sim!") e a mesa do bolo no centro; dos lados, mesas com arranjo e cadeira dourada; pista clara redonda, lustre e cordões de luz no teto. Usa também `mesa_redonda_restaurante` e `taca_restaurante`. Use com `aoRaio: 0.6` e chame `posar(f, forca)` |
| `natal(kit)` | `LOOKS.natal` | presente, Natal, fim de ano, família, surpresa, objeto em cima da mesa | sala de estar na noite de Natal: parede petróleo com lambri, a árvore acesa no centro com os presentes embaixo; à esquerda, o sofá, os quadros e a guirlanda; à direita, a janela com a cidade à noite, a cortina vermelha e a planta; tapete redondo e cordões de luz no alto. Usa também `vaso_planta`. Use com `aoRaio: 0.6` e chame `posar(f, forca)` |
| `posto(kit)` | `LOOKS.posto` | limite, gasto, consumo, abastecer, energia, preço, viagem, fim de ano | posto de gasolina à noite, no Natal: a cobertura com os painéis acesos e a testeira verde, a bomba na ilha, no centro, com o visor de litros; à esquerda, o pinheiro enfeitado; à direita, o totem "24h"; as colunas enroladas de luzinhas, a loja de conveniência acesa e a cidade ao fundo. Use com `aoRaio: 0.6` e chame `posar(f, forca, bombeia)` |
| `banca(kit)` | `LOOKS.banca` | notícia, novidade, informação demais, filtrar, escolher o assunto, conteúdo, manhã | banca de jornal na calçada, de manhã cedo: a banca acesa por dentro no centro, com quatro prateleiras de revistas, o letreiro e o toldo listrado; em volta, as pilhas de jornal; calçada de pedra portuguesa, os postes ainda acesos, a rua com o comércio fechado e o céu amanhecendo. Use com `aoRaio: 0.6` e chame `posar(f)` |
| `obra(kit)` | `LOOKS.obra` | construir, trabalho, começar do zero, serviço, profissão, cidade pequena, fazer errado | obra no sertão, no pôr do sol: a parede de tijolo no centro, que sobe torta a cada corte; à esquerda, o andaime, a betoneira, a areia e os sacos de cimento; à direita, o carrinho de mão, os tijolos e o refletor; pilares com vergalhão, mandacaru, cordão de lâmpadas e o rio com a cidade ao fundo. Use com `aoRaio: 0.6` e chame `posar(f, fiadas, cai)` |
| `equipe(kit)` | `LOOKS.equipe` | agentes, equipe, vários Claudes, dividir o trabalho, conferir, empresa grande | escritório de dois andares, à noite, em que todo funcionário é um Claude: as mesas no térreo e no mezanino, uns no notebook e outros com a lupa; no centro, o mural "Funcionário do mês", sempre o mesmo; janelas com a cidade acesa, ripas de madeira, plantas e um avião de papel que cruza o começo. Usa também `claude`, `notebook`, `lupa`, `vaso_planta`, `estante_livros` e `luminaria_pendente`. Use com `aoRaio: 0.6` e chame `posar(f, acena)` |
| `biblioteca(kit, { total, soltas, perto, areas, letreiro })` | `LOOKS.biblioteca` | organizar, memória, contexto, anotações, achar uma informação, estudo, silêncio | biblioteca pequena, à noite: a estante de nogueira cobre a parede do fundo e a da direita, com as notas contadas de verdade (`total`, padrão 600), uma cor e uma plaquinha por assunto (`areas`: sete pares de nome e cor); a placa acesa no alto (`letreiro`); à esquerda, a janela com a lua, a planta e o cartaz de silêncio; a escada de rodinhas corre na frente da estante. Usa também `vaso_planta`. Use com `aoRaio: 0.6` e chame `posar(f)` |
| `portaria(kit, { pos, giro, nome, mural, regras, solta, visor, placa })` | `LOOKS.portaria` | permissão, autorização, regra, segurança, limite, barrar, liberar, quem entra e quem não entra | portaria de um prédio, à noite: no centro, a porta de vidro acesa, com o elevador, a marquise com o nome (`nome`) e os degraus; à direita, a guarita, com o balcão e o mural (`mural`: o título; `regras`: os 15 bilhetes); entre os dois, a cancela (`visor`: o que está escrito na caixa; `placa`: o aviso pendurado no braço); à esquerda, o jardim e a cidade; do lado da câmera, a rua. Usa também `vaso_planta`, `arbusto`, `arbusto_b` e `arvore_redonda`. Use com `aoRaio: 0.6` e chame `posar(f, dentro)` |
| `cozinha(kit, { ilha, etiqueta, potes, hora })` | `LOOKS.cozinha` | sobra, desperdício, validade, limite, receita, passo a passo, preparar a semana, juntar ingredientes | cozinha à noite: azulejo petróleo, a janela com a cidade no centro, a geladeira que abre e acende, cheia de potes com etiqueta (`etiqueta`: as duas linhas; `potes`: até 18), a bancada, o relógio de parede (`hora`: 23.83 = 23h50) e as luminárias quentes; com `ilha: true`, a ilha com o fogão na frente, à direita. Usa também `janela`, `vaso_planta` e `luminaria_pendente`. Use com `aoRaio: 0.6` e chame `posar(f, porta, cheia)` (`porta` de 0 a 1) |
| `feira(kit, { pos, giro, capasA, capasB, letreiros, placas })` | `LOOKS.feira` | vender, comprar, preço, escolher, comparar, novidade, peso, antes e depois, dois nichos | feira livre de manhã: no centro, a banca de dois lados num tablado redondo, que gira e mostra o outro lado (`capasA`, `capasB`: oito vídeos de cada), com o letreiro que vira (`letreiros`: o do lado A, o de trás dele e o do lado B) e duas placas espetadas (`placas`); à direita, o balcão do feirante, com a toalha xadrez e três caixotes de vídeos; dos lados, as bancas de fruta; no fundo, a rua, as árvores e o céu. Cada vídeo é uma fruta: uma placa em pé, com cabinho e folha. Usa `caixote_feira` e `barraca_feira`. Use com `aoRaio: 0.6` e chame `posar(f, momentos, enche)` |
| `palco(kit, { luz, poltrona })` | `LOOKS.palco` | ideia de negócio, avaliação, investimento, lucro e prejuízo, conta, aprovado ou recusado, concurso, apresentar algo | palco de um programa de investidores inventado, à noite: a parede curva índigo com tubos de luz âmbar, a entrada acesa no centro, a plateia dos dois lados, as câmeras de estúdio, a treliça com os refletores e o anel de luz no chão; à direita, a poltrona grande do investidor (`poltrona`: `{ p, r }`); à esquerda, a luz de quem apresenta (`luz`); no alto, o placar pendurado, que se escreve, desce e gira. Usa `poltrona_investidor`, `camera_tv` e `refletor_palco`. Use com `aoRaio: 0.6` e chame `posar(f, { acende, torcida })` (os dois de 0 a 1) |

| `salaDoGato(kit, { cama, quadros, gato })` | `LOOKS.salaDoGato` | bicho, casa, bagunça, rotina, conteúdo de nicho, alguém que atrapalha | o apartamento de um gato, à noite: parede petróleo com lambri, a janela com a cidade, o sofá, o arranhador, a estante de livros e o abajur aceso; no centro, a mesa (2,6 x 1,2 m, tampo a 0,72 m), que é o palco. Com `cama: true`, à esquerda, em x -5,4, a cama com os dois pés de quem dorme para fora da coberta (`pes`, para mexer). À direita, em x 5,4, a parede livre recebe a `estanteDaSemana`. `quadros`: as cores dos pôsteres; `gato`: as cores do gato desenhado neles. Usa `janela`, `sofa_natal`, `estante_livros` e `vaso_planta`. Use com `aoRaio: 0.6` e chame `posar(f)` |
| `salaInterrogatorio(kit, { titulo, rodape, porta, folhinha })` | `LOOKS.interrogatorio` | perguntas, descobrir a verdade, investigar, desculpa, mistério, diagnóstico, clientes que sumiram, juntar pistas | sala de interrogatório de comédia, à noite: parede petróleo com azulejo até a cintura, piso de cimento e canos no teto; no centro, o quadro de cortiça com doze fichas sem rosto, que voam até o lugar, ganham o barbante vermelho e acendem (`titulo`: o papel no alto; `rodape`: a linha de baixo das fichas; `folhinha`: o nome e os dois valores da folhinha que vira); à esquerda, a janela de persiana e os arquivos; à direita, a porta de vidro aceso (`porta`), o relógio e o cabideiro. Usa `arquivo_aco_gavetas` e `cabideiro`. Use com `aoRaio: 0.6` e chame `posar(f)` |
| `lojaVestidos(kit, { letreiro, placa, araras, vestidos })` | `LOOKS.loja` | loja, aluguel, prazo, multa, devolução, cliente que some, estoque, festa, pequeno negócio, atendimento | loja de vestidos de festa, no fim da tarde: parede sálvia com molduras, piso de madeira em espinha e tapete redondo; no centro, à direita, a porta de vidro que abre para a rua dourada, com o sino (`placa`: o aviso dela), embaixo do letreiro dourado (`letreiro`); à esquerda, o provador de veludo, uma arara e um manequim vestido; à direita, o espelho de lâmpadas, a outra arara e as caixas de chapéu (`araras`: a cor, o corte e a altura de cada vestido; `vestidos: false` tira os manequins do fundo). Usa `vaso_planta`. Use com `aoRaio: 0.6` e chame `posar(f)`, `porta(k)` (0 a 1) e `sino(a)` |
| `praiaNoite({ ondas, fogos, antes, depois, troca, velas })`, de `motor/praia.ts` | `LOOKS.praia` | virada de ano, meta, antes e depois, recomeço, agradecimento, despedida, número que muda, algo que o tempo apaga | praia à noite: areia com textura, que se molha e se escreve; o mar, com ondas que vão e voltam; a lua, os morros e a enseada acesa no fundo; duas tochas de bambu. Do lado da câmera, para quando ela olha do mar para a areia: o calçadão com coqueiros, postes, quiosque e prédios. Usa `chapeu_detetive` só se o Claude for de chapéu. Use com `aoRaio: 0.6` e chame `posar(f, { pes, luzFogos })` |

Os cômodos são abertos para a câmera (em +z), com a parede do fundo a uns 3 a 4 m dos personagens, que ficam perto da origem. `livres` é a área sem móveis ({p, r}); o padrão é um círculo de 1,6 m no centro. Cada um foi testado numa conversa de 12 s com a voz do ECC: a régua do `conferir.mjs` passou, o tremido ficou entre 0,7 e 3,7 (o limite é 4,0) e o render levou de 3,7 a 3,9 s por segundo de vídeo, igual ao terraço. O Claude também anda neles (o curta comum).

![O escritório: os dois, o close, o close com cartão e o Claude andando](imagens/cenario-escritorio.jpg)
![O quarto](imagens/cenario-quarto.jpg)
![O café](imagens/cenario-cafe.jpg)
![A sala de aula](imagens/cenario-salaDeAula.jpg)
![A oficina](imagens/cenario-oficina.jpg)
![O cartório](imagens/cenario-cartorio.jpg)
![A sala de aula antiga](imagens/cenario-escola.jpg)
![O consultório](imagens/cenario-consultorio.jpg)
![A loja de conveniência](imagens/cenario-conveniencia.jpg)
![A barbearia](imagens/cenario-barbearia.jpg)
![O restaurante](imagens/cenario-restaurante.jpg)
![O cinema](imagens/cenario-cinema.jpg)
![A festa de casamento](imagens/cenario-festa.jpg)
![A sala de Natal](imagens/cenario-natal.jpg)
![O posto de gasolina](imagens/cenario-posto.jpg)
![A banca de jornal](imagens/cenario-banca.jpg)
![A obra](imagens/cenario-obra.jpg)
![O escritório dos Claudes](imagens/cenario-equipe.jpg)
![A biblioteca](imagens/cenario-biblioteca.jpg)
![A portaria](imagens/cenario-portaria.jpg)
![A cozinha](imagens/cenario-cozinha.jpg)
![A feira livre](imagens/cenario-feira.jpg)
![O palco de investidores](imagens/cenario-palco.jpg)
![A sala do gato, a estante da semana e o gato vivo](imagens/cenario-sala-do-gato.jpg)
![A sala de interrogatório, o quadro que acende, a lupa e as respostas](imagens/cenario-interrogatorio.jpg)
![A loja de vestidos, a etiqueta que trava, o vestido que pula e o dedo no botão](imagens/cenario-loja.jpg)
![A praia de noite, a escrita na areia, a onda que revela, a lista que o mar leva e os fogos](imagens/cenario-praia.jpg)
![O estúdio](imagens/cenario-estudio.jpg)

As peças dos cômodos, no kit: `mesa_escritorio`, `cadeira_escritorio`, `cadeira_gamer`, `luminaria_mesa`, `estante_livros`, `quadro_branco` (face `quadro_face`), `lousa` (face `lousa_face`), `lousa_cardapio` (face `lousa_cardapio_face`), `cama`, `prateleira`, `balcao`, `maquina_cafe`, `xicara`, `mesinha`, `cadeira_cafe`, `banqueta`, `carteira` e `janela`. As de parede (o quadro, a lousa, o cardápio, a prateleira, a janela) saem assentadas no chão, como toda peça do kit: ponha a altura na posição (o quadro a 1,0 m, a lousa a 0,9 m, a janela a 0,75 m). As partes servem soltas: `pisoMadeira`, `paisagem(largura, altura, hora)` (a cidade atrás da janela), `cartaz(largura, altura, desenho)` (pôster, quadro de parede, mural), `telaCodigo()` e `telaGrafico` (o que vai no monitor). As da oficina: `carro_oficina`, `pneus`, `painel_ferramentas`, `bancada`, `carrinho_ferramentas`, `portao_enrolar`, `tambor_oleo` (o capô do carro gira em `carro_capo`; o painel sai assentado no chão e vai a 1,32 m). As do cartório: `balcao_cartorio`, `carimbo`, `almofada_carimbo`, `pilha_processos`, `pilha_processos_alta`, `estante_livros_registro`, `arquivo_aco_gavetas`, `luminaria_banqueiro`, `painel_senha` (face `painel_senha_tela`) e `fila_poste`. As do consultório: `armario_prontuarios`, `maca`, `balanca_medica`, `biombo`, `negatoscopio` (tela `negatoscopio_tela`), `esqueleto` e `banco_giratorio`. As da loja de conveniência: `geladeira_bebidas`, `gondola_salgadinhos`, `balcao_loja`, `caixa_registradora` (face `caixa_registradora_tela`), `estufa_salgados`, `maquina_raspadinha` e `freezer_sorvete`. As da barbearia: `cadeira_barbeiro`, `capa_barbeiro`, `tesoura_barbeiro`, `espelho_mao`, `bancada_barbeiro`, `espelho_lampadas`, `poste_barbeiro`, `degrau_barbeiro`, `cabelo_torto`, `tufo_cabelo`, `pernas_sentado`. As do restaurante: `mesa_restaurante`, `mesa_redonda_restaurante`, `cadeira_restaurante`, `castical`, `taca_restaurante`, `prato_posto`, `vaso_rosa`, `conta_restaurante`, `adega_parede`, `arandela`. As do cinema: `poltrona_cinema`, `balde_pipoca`, `copo_refri`. As da festa: `bolo_casamento`, `arco_flores`, `cadeira_festa`, `centro_flores`, `lustre_festa`, `gravata_borboleta`, `prato_bolo`. As da sala de Natal: `arvore_natal`, `sofa_natal`, `embrulho_a`, `embrulho_b`, `embrulho_c`, `guirlanda_natal`, `mesa_natal` (os embrulhos são fechados; para abrir em cena, use a `caixa_presente`). As do posto: `bomba_posto` (visor `bomba_visor_tela`), `bico_mangueira`, `bone_frentista`, `pinheiro_posto`, `coluna_posto` e `totem_posto` (face `totem_face`). As da banca: `banca_jornal`, `fardo_jornal`, `pilha_jornal`, `pilha_jornal_baixa`, `jornal_dobrado` (face `jornal_capa`), `boina_jornaleiro` e `peixe_embrulhado`. As da obra: `tijolo_baiano`, `tijolos_pilha`, `palete_tijolos`, `capacete_obra`, `colher_pedreiro`, `betoneira`, `carrinho_mao`, `monte_areia`, `sacos_cimento`, `andaime`, `pilar_obra`, `mandacaru`, `refletor_obra`. As do escritório dos Claudes: `mesa_claude` e `pufe_redondo`. As da biblioteca: `balcao_biblioteca`, `fichario_biblioteca` (face `fichario_face`), `oculos_claude`, `livros_degrau` e `escada_biblioteca`. As da portaria: `quepe_porteiro`, `cancela_base` (visor `cancela_visor_tela`, lâmpada `cancela_luz`), `balcao_portaria` e `interfone_portaria`. As da cozinha, todas ocas quando abrem: `geladeira` (porta `geladeira_porta`, painel `geladeira_tela`), `pote_comida` (tampa `pote_comida_tampa`, face `pote_comida_face`), `lixeira` (tampa `lixeira_tampa`), `panela` (o caldo é `panela_caldo`), `marmita` de dois vãos (tampa `marmita_tampa`, face `marmita_face`), `pasta_aberta` (face `pasta_aberta_face`), `ilha_cozinha` (fogão `ilha_fogao`), `bancada_cozinha`, `despertador` (face `despertador_face`), `avental_claude` e `chapeu_chef`. As da feira: `caixote_feira` e `sacola_feira` (ocos, com fundo), `balanca_feira` (pratos ocos; a viga é `balanca_viga`, os pratos `balanca_pratoE/D`, o visor `balanca_visor_tela`), `facao_feira` e `barraca_feira` (um lado da banca; as cores do toldo são `toldo_a` e `toldo_b`). As do palco: `poltrona_investidor` (o assento fica a 0,5 m), `camera_tv`, `refletor_palco`, `gravata_claude`, `moto_entrega` (com o piloto; baú oco, tampa `moto_bau_tampa`, face `moto_bau_face`), `marmita_fit`, `freezer_novo` e `porta_cliente`. As da sala de interrogatório: `mesa_interrogatorio`, `cadeira_interrogatorio`, `luminaria_interrogatorio` (cabeça `li_cabeca`, lâmpada `li_bulbo`), `chapeu_detetive`, `sobretudo_detetive`, `prancheta_mao` (face `prancheta_mao_face`), `carimbo_grande` (face `carimbo_grande_face`) e `cabideiro`.

**Sentado numa cadeira** (a barbearia): o boneco continua em pé, uns 16 cm acima do chão, e a peça `capa_barbeiro` (filha dele, em y 0,408) cobre as coxas e os braços. Esconda `boneco_pernaE/D` e `boneco_bracoE/D`, e ponha a peça `pernas_sentado` (filha dele, em y 0,05) para as canelas aparecerem no apoio dos pés da `cadeira_barbeiro`. A posição do `ator()` leva a mesma altura. O Claude sobe no `degrau_barbeiro` (y 0,30) para os olhos ficarem perto dos do cliente. A tesoura (`tesoura_barbeiro`, com `tesoura_a` e `tesoura_b` que giram em z) e o `espelho_mao` vão como filhos do braço dele. Para a piada do corte que saiu torto, a peça `cabelo_torto` (filha de `boneco_cabeca`, em y 0,30, com a cor do cabelo da ficha) entra no lugar do `boneco_cabelo_padrao` num corte de câmera.

**Sentados à mesa** (o restaurante): os dois continuam em pé atrás da `mesa_restaurante`, com a toalha até o chão na frente, e as pernas do boneco (`boneco_pernaE/D`) ficam escondidas. Cada um ganha uma `cadeira_restaurante` atrás, com escala de 1,2 a 1,3, para o encosto aparecer. O que fica entre os dois na mesa (vela, flor, taça) tem até uns 25 cm de altura, senão cobre a boca no close: use o `castical` com escala 0,6 e o `vaso_rosa` com 0,62. A chama (`castical_chama`) é um pivô: varie a altura dela a cada quadro. A taça na mão é uma segunda `taca_restaurante`, filha do braço, que troca de lugar com a da mesa num corte de câmera.

**No cinema:** os dois ficam em pé na fileira do meio (x de -0,74 e 0,76), com as pernas escondidas; a fileira da frente, um degrau abaixo, cobre o que está embaixo. Cada um ganha a sua `poltrona_cinema` atrás, com escala de 1,2 a 1,3, e o Claude senta numa almofada (uma caixa arredondada de 0,3 m) para os olhos ficarem na altura dos do outro. O `balde_pipoca` vai como filho do braço dele. **O plano do telão:** num trecho da fala, troque a câmera por uma atrás deles (posição [0,1, 2,75, -4], olhando [0, 1,75, 7,4], lente de 58), com o assunto do vídeo desenhado na tela (`tela(c, W, H, f)`), e chame `posar(f, true)` nesse trecho. Nele, a `REGUA` devolve `olhos: []`, porque os rostos estão de costas.

**Na festa:** os dois ficam em pé na pista, e o Claude num tablado redondo de 0,3 m, para os olhos ficarem perto dos do outro. A `gravata_borboleta` é filha dele, em [0, 0,235, 0,4]: mais alta, tapa a boca. Desça a legenda uns 165 px nos planos dele, para não cobrir a gravata. O `prato_bolo` vai como filho do braço, com escala 1,9. **Apagar as luzes numa virada:** `posar(f, forca)` com `forca` de 1 a 0 baixa o salão, mas a luz principal continua; para o apagão aparecer, ponha também uma camada azul-escura (até 80%) no `Video.tsx`, entre o `Palco` e os cartões. O `conferir.mjs` acusa "tela de uma cor só" nesse trecho, e é esperado.

**Na sala de Natal:** os dois ficam em pé no tapete, com a `mesa_natal` na frente (em [0,06, 0, 0,57], escala [1,36, 0,6, 1,1], tampo a uns 0,3 m), para o objeto do vídeo aparecer entre eles sem cobrir a boca. O Claude fica num pufe redondo de 0,45 m (um cilindro com a borda arredondada), para os olhos ficarem perto dos do outro. Num plano de perto só do objeto, a `REGUA` devolve `olhos: []`, `boca: null` e `cartao: null`, porque não há rosto para medir.

**No posto:** os dois ficam em pé na pista, na frente da bomba, e o Claude em cima de um pneu deitado com tampa (0,3 m), para os olhos ficarem perto dos do outro. O `bone_frentista` é filho dele, em [0, 1,0, 0], com escala 1,12; esconda o boné no close do outro, porque a aba entra na frente da lente. O `bico_mangueira` também é filho dele, em [-0,3, 0,6, 0,52]; a mangueira é um tubo refeito a cada quadro, do bico até [0,42, 1,5, -1,7]. O visor da bomba conta os litros a partir do quadro `bombeia`: para isso aparecer, deixe esse trecho no plano dos dois.

**Na banca:** os dois ficam em pé na calçada, e o Claude em cima do `fardo_jornal` (0,3 m), para os olhos ficarem perto dos do outro. A `boina_jornaleiro` (escala 1,12), o `jornal_dobrado` (1,15) e o `peixe_embrulhado` (1,05) são filhos dele. O que ele mostra na mão sai de trás dele e volta para lá, em arco: objeto que só aparece na mão parece defeito. No close do Claude com cartão, o cartão cobre a parte de cima da boina.

**Na obra:** os dois ficam em pé na terra, na frente da parede, e o Claude em cima do `palete_tijolos` (0,3 m), para os olhos ficarem perto dos do outro. O `capacete_obra` do boneco é filho de `boneco_cabeca`, em [0, 0,555, 0], com escala 1,03: esconda o topo do cabelo, que atravessa o capacete. O do Claude é filho dele, em [0, 0,985, 0], com escala 1,14; com cartão no close, encolha a altura dele para 0,6, senão as nervuras aparecem por cima do cartão. A `colher_pedreiro` (0,86) também é filha do Claude, em [0,52, 0,5, 0,52]. No `posar(f, fiadas, cai)`, `fiadas` vai de 3 a 10: mude só nos cortes, para a parede subir sem ninguém ver. O tijolo solto de cima cai no quadro `cai`: deixe esse trecho no plano dos dois, com a opção `planos` do `dialogo`.

**No escritório dos Claudes:** os dois ficam em pé no carpete, e o Claude em cima do `pufe_redondo` (0,3 m, escala [0,86, 1, 0,86]), para os olhos ficarem perto dos do outro. O crachá é a peça `cracha` (0,62), filha de `claude_corpo`, em [0,2, -0,37, 0,395]: esconda as partes `tubo*`, porque o cordão passa por cima da boca. No `posar(f, acena)`, `acena` é [início, fim] em quadros: deixe esse trecho no plano dos dois. Para o Claude da frente acenar junto, chame `acenar(claude, f, k, true, 0, 1)` depois de animá-lo, com `k` de 0 a 1; o aceno do `animarClaude` gira o braço para dentro do corpo. Um Claude menor (escala 0,5, com a `lupa`) em cima do `arquivo_aco_gavetas`, atrás dele, serve de conferente.

**Na biblioteca:** o Claude de bibliotecário fica em cima do `livros_degrau` (0,3 m), atrás do `balcao_biblioteca` (0,5 m de altura, com o centro a 0,72 m na frente dele, no mesmo giro). O que fica no balcão é baixo, para não cobrir a boca: o `fichario_biblioteca`, o `carimbo` (escala 1,75) e a `almofada_carimbo`. O `oculos_claude` é filho de `claude_corpo`, em [0, -0,092, 0,4]. O braço que carimba, pega e joga é o `alcancar(claude, lado, alvo, k)`: chame em todo quadro, depois de animá-lo, com o ponto no espaço dele e `k` de 0 a 1. **Tirar notas da estante:** peça `soltas: 2` e, em `perto`, o ponto da estante; o cenário deixa o lugar vazio e devolve as `vagas` (`p`, `e`, `h`, `cor`). Para cada vaga, crie uma `nota(cor, e, h, 0.26, título)` e anime da vaga até a mão e de volta: o buraco na estante mostra de onde ela saiu. **Na escada:** a plataforma fica a 0,72 m; ponha o Claude em [x, 0,72, -1,96], de frente para a câmera, e mova a `escada` (que o cenário devolve) com o mesmo x. Esse plano e o da estante de perto são montados à mão, e a `REGUA` devolve `olhos: []` no que não tem rosto. O que um personagem carrega precisa de um fim à vista (cai no chão, volta para o lugar): sumir num corte parece defeito.

**Na portaria:** o porteiro fica no degrau da guarita (0,3 m, já no cenário), em `pos` e com o giro `giro` (o padrão é [0,74, 0,3, 0,05] e -0,7, o lugar do Claude nos outros cenários). O `quepe_porteiro` é filho de `claude_corpo`, em [0, 0,3, 0], com escala 1,04: mais baixo, a aba afunda na testa e parece uma sobrancelha. **Os bilhetes** são `bilhete(linhas, cor, largura, altura, { tinta, fita })`: o que a pessoa cola no balcão vai como filho de `balcao`, em z 1,035. O bilhete `solta` fica por cima do mural e se anima à parte (`casa` é o lugar dele): caindo, desce ao lado do rosto, nunca na frente dos olhos. **A cancela:** `cancela.girar(cancelaEm(momentos, f))`, com `momentos` em ordem, como `[[120, "cai"], [200, "sobe"]]`; ela bate 8 quadros depois do "cai" (ponha ali a `batida` pesada e a sacudida), e `cancela.luz("vermelha")` acende a lâmpada. Num corte, use "alto" ou "baixo". Para várias, crie outras com `cancela(kit)`, com a caixa fora do quadro. Para alguém parado por ela, ponha o personagem no degrau do prédio, em [-1,02, 0,4, -1,78], de frente para a câmera, com o balcão escondido. **Visto de dentro do prédio:** `posar(f, true)` esconde a fachada e a guarita e mostra a rua; a câmera vai para trás da porta (z de -3,6 a -4,7), e quem ficou de fora, em [-1,72, 0, 0,08], olhando para ela. O que a fala não diz pode estar escrito na cena (o nome do programa no `visor`). Quando a fala diz que alguém espera uma resposta, mostre a resposta chegando.

**Na cozinha:** numa conversa, os dois ficam em pé no centro, sem a `ilha`, e o Claude num pufe ou caixa de 0,3 m; a geladeira fica atrás, à esquerda. No curta comum, com `ilha: true`, o Claude fica atrás dela, em cima de uma caixa de 0,6 m, em [x, 0,6, -1,65], e o que ele mostra vai no tampo (y 0,75, z -0,8). A `panela` apoia no fogão, em [0,15, 0,82, -0,8]. A `lixeira` aberta precisa de 0,75 m livres atrás dela, para a tampa. O `chapeu_chef` é filho de `claude_corpo`, em [0, 0,385, -0,02]; o `avental_claude` também, em [0, -0,335, 0,378], embaixo dos olhos, e sai sem contorno. No `claude_rosto`, que fala, ele tapa a boca nessa altura: ponha em [0, -0,4, 0,378], com escala [1, 0,68, 1]. Peça que veste o personagem chega pela frente dele, e não por dentro. **A geladeira que esvazia:** mostre os potes saindo, ou só volte a ela depois de mostrar para onde foi a comida; cheia num corte e vazia no seguinte parece comida jogada fora.

**Na feira:** o feirante fica no caixote atrás do balcão (0,3 m, já no cenário), em `pos` e com o giro `giro` (o padrão é [0,74, 0,3, 0,05] e -0,7). O que vai em cima do balcão é filho de `posto`, com o tampo a 0,52 m. O avental é o `aventalFeirante(kit, claude)`, que já veste. **A banca que vira:** `momentos` em ordem, como `[[900, "vira"], [1000, "volta"]]`; ela assenta 23 quadros depois (ponha ali a `batida`), e os vídeos dos caixotes da frente saltam e trocam de capa junto: sem isso, parece que só o fundo mudou. Para um corte, use "lado A" ou "lado B". Com `enche: 0`, os vídeos caem nos caixotes na abertura, e `cai(i, 0)` diz o quadro de cada pouso. **Os objetos servem em qualquer cena:**

- `videoFruta(textura, cor, { l })`, com a capa feita por `desenharCapa({ linhas, cor, claro, icone, perfil, vistas })`;
- `frutaAberta(capa, ["RECEITA", linhas], ["SEGREDO", linhas])`: o vídeo que abre em duas metades com `abrir(k)`. O `facao_feira` (escala 1,35) desce no meio antes, com a mão no cabo pelo `alcancar`. Filme de cima (uns 35 graus) e incline as metades 0,48 para trás, para os olhos dele ficarem à vista;
- `balancaFeira(kit)`: `pender(vigaEm(f, leve, pesado))`; o prato bate 4 quadros depois do `pesado`, e o que está no outro prato salta. `prato("E")` e `prato("D")` dão o ponto onde a coisa pousa. O número do visor sobe junto com o do vídeo;
- `embrulho(capa, "TÍTULO")`: `dobrar(esquerda, direita, barbante)`, um depois do outro, deitado no balcão (giro x de -pi/2);
- `plaquinha(["Tá", "fresco!"], ["R$ 12", "a dúzia"])`: `girar(a)`, com o verso em pi e 3 pi. A mão bate na quina dela, por fora: pela frente, atravessa a placa.

A `sacola_feira` tem a alça da frente caída, para se ver o que está dentro.

**No palco:** quem apresenta fica em `luz` (o padrão é [-0,64, 0, 0,05], giro 0,62), e o Claude, sentado na poltrona, em [0,86, 0,25, -0,1], com o giro -0,66: chame `sentarClaude(claude, f)` em todo quadro, depois do `animarClaudeFala`. A `gravata_claude` (escala 0,86, e `escalar(g, [1.3, 1, 1])`) é filha de `claude_corpo`, em [0, -0,395, 0,392], e balança nos impactos. O nome do programa não aparece: não ponha nome, logo nem cara de programa de verdade. **O placar** é `placar.mostrar("chave", linhasDoPlacar([["2 VENDAS", "#f3b7b0", 0.17], ["R$ 90", "#5dff80", 0.42]]))`. `placar.mexer(desce, gira, torto)` o abaixa e o gira: em -pi, aparece o outro lado, então troque o desenho no meio do giro. O plano que o mostra inteiro é feito à mão, uns [0, 1,2, 6,8] olhando [0, 1,3, 0], com lente de 42; nos fechados, `placar.ver(false)`, senão as letras saem cortadas no canto. **As partes servem em qualquer cena:**

- `contaEmFatias(kit, 12, [["MASSA", 3.5, "#c9542f"], ["POTE", 0.9, "#a9743a"]], { aviso: "estimativa" })`: o preço sai da marmita como uma torre, cada custo pula para o lado na palavra dele, e a sobra é calculada. Entre um pulo e outro, 10 quadros ou mais: juntos, os custos se cruzam no ar. O custo que a fala não cita pula entre dois que ela cita;
- `guardaChuva(["#e2574c", "#ffe9dc"])`: abre e fecha de verdade com `abrir(k)`, e o pivô é a mão, no cabo. Ao fechar, incline-o antes para fora do rosto. `pintar("chave", desenho)` escreve no pano (um carimbo, um logo da pessoa);
- `motoEntrega(kit, 0.6)`: `andar(f, x, z, freia, olha)`, `tampa(k)`, `letreiro("ENTREGA", "R$ 8")`, `cor("#c42b24")` e `vaga(i)`, o lugar da i-ésima `marmita_fit` pequena (escala 0,34) no baú, que é oco. O que entra no baú passa pela frente da tampa, porque ela abre para trás. Com a `porta_cliente` na mesma escala e um boneco com `scale.setScalar(0.6)`, a entrega vira uma maquete em cima do palco. Os sons: `props-moto-arrive` quando ela aparece, `props-moto-brake` ao frear, `props-moto-horn` parada, `props-moto-leave` ao sair e `props-moto-pass` no meio da passagem, todos com `tipo: "curto"`, para ficarem embaixo da fala;
- `folhaQueDobra(["CARTA DE", "AVISO"])`: `dobrar(k)`. Na mão, ela fica em cima do punho (0,225 m acima da ponta do braço): no meio do braço, ele a atravessa. O mesmo vale para o celular;
- `marmita_fit` (tampa `marmita_fit_tampa`, comida `marmita_fit_comida`, face `marmita_fit_face`), `freezer_novo` (com laço, fechado) e `porta_cliente` (folha `pc_folha`: rotação y positiva abre para fora; número em `pc_numero_face`).

**Tela que precisa de print não segura a conversa:** o cartão entra cedo, com tudo escrito, junto com a fala que o apresenta. Silêncio entre as falas só para dar tempo de ler parece erro.

**O gato vivo** (`src/motor/gato.ts`): o personagem que apronta enquanto a voz narra. `new Gato(kit, { cores: { pelo: "#d9903f", listra: "#a35a22", claro: "#f3e7d3", olho: "#5fa8a0" } })`; sem `cores`, é cinza rajado. Ponha as quatro peças `gato_*` em `PECAS`, mova o `g.grupo` e chame `g.posar(f, pose)` em todo quadro. A pose:

- `corpo`: `"sentado"`, `"deitado"` ou `"em_pe"`; em pé, `anda` é a distância andada, em metros, e as patas alternam sozinhas;
- `pataE` e `pataD`: o ponto que a pata alcança, no espaço dele. Para um ponto do mundo, `noGato(g, [x, y, z])`, depois de pôr o grupo no lugar. O tapa são três tempos: a pata sobe devagar, bate em 2 quadros e volta;
- `pupila` (0 fenda, 1 redonda), `palpebra` (0,4 é o olhar debochado, 1 dorme), `zanga` (+ bravo, - pidão), `boca` (miado e bocejo), `olhar`, `cab` (giro, para cima, inclinação) e `cabDesl`;
- `rabo` (`"enrolado"`, `"alto"`, `"pendurado"`) e `agita`.

Ele tem o tamanho do Claude de propósito: pequeno, some no celular. A piada é ele estragar o que a frase mostra, uma vez por cena, e olhar para a lente depois. O gato não fala a narração: a boca só abre no miado. `caraDeGato(c, x, y, r, { olho })` é a mesma cara em desenho, para pôster e tela.

**Na sala do gato:** o que carrega a história fica em cima da mesa, e o Claude em pé atrás dela, em [x, 0,48, -1,05]: na borda ou fora dela, ele parece flutuar. **As partes servem em qualquer cena:**

- `new CopoQueQuebra([[0, -1.0], [12, -1.15], [24, -1.33]])`: copo oco, com água, que desliza a cada empurrão (`[quadro, x]`), tomba na borda e estoura em cacos e poça. A pata segue o `toque(f)`; o som vai no `bate`. Abra o quadro uns 0,7 m além da borda, senão ele cai fora da vista;
- `estanteDaSemana({ nomes })`: oito vagas etiquetadas, a última em destaque. `vaga(i)` é onde o cartão pousa, `fio(i, k)` leva o fio da vaga até a última sem cruzar etiqueta, e o `topo` aguenta um gato deitado. Com ela em cena, desça a legenda para 1530 px (`LEGENDA_Y`);
- `caixaPapelao(largura, altura, fundo)`: oca, com as abas em `userData.abas`. Gato deitado cabe numa de 0,86 x 0,44 x 1,1;
- `maoCarimbo({ pele, manga, punho, tinta })`: o punho com o carimbo. Vista de cima, a manga não pode passar na frente do rosto: gire a mão em y;
- `cartaoDesenhado(largura, altura, espessura, cor, desenho)`: cartão com o desenho na própria face, sem placa solta; `redesenhar(chave, desenho)` troca.

**Na sala de interrogatório:** é comédia de detetive, nunca polícia de verdade: sem arma, algema nem distintivo. Os dois ficam atrás da `mesa_interrogatorio` (em [0, 0, 0,72], tampo a 0,62 m), com as pernas escondidas e uma `cadeira_interrogatorio` (escala 1,15) atrás de cada um: o boneco em [-0,7, -0,2, -0,12], com o giro 0,5, e o Claude em [0,74, 0,27, -0,3], com o giro -0,52. O `chapeu_detetive` (escala 0,9) é filho de `claude_corpo`, em [0, 0,335, -0,02], e o `sobretudo_detetive`, em [0, -0,41, 0]: mais alto, ele cobre a boca.

- **O quadro** (`quadro`): `fichas[i].voar(f, sai, mao)` joga a ficha da mão até o lugar; ela sai ao lado do chapéu, nunca atrás dele. `fichas[i].acender(k)` troca o "?" por uma pessoa colorida, sem rosto. `barbante(k)` liga os pinos, e `folhinha(k)` vira a folha. Esconda o que não usar: as três de visto verde (`fechadas`), o `titulo` e a `folha`. O plano que o mostra inteiro é [0, 1,95, 3,45] olhando [0,02, 2,2, -2,3], com lente de 45, os dois e a mesa escondidos e a legenda em 1440 px. **O que acontece no quadro continua lá:** mensagem ou ficha que some depois do corte desfaz a história.
- **A `luminaria_interrogatorio`** gira pela `li_cabeca` (ordem "YXZ"). Ponha um `SpotLight` no lugar dela, apontado para quem responde. Ela só aparece no plano dos dois: nos de perto, esconda, porque cobre a boca. Virada para a câmera, some o `claraoLampada()`, com a opacidade até 0,75. A sala é escura, mas os rostos se leem: a principal continua vindo da frente.
- **`prancheta_mao`** (escala 0,78, deitada a -1,12 em x), com a folha de baixo em `prancheta_mao_face`; `folhaPrancheta(0.4, 0.52, desenho)` é a de cima: filha da prancheta, em [0, 0,545, 0,022], com `virar(k)`.
- **`carimbo_grande`:** a palavra vai em `carimbo_grande_face`, e o punho, na mão do Claude (`alcancar`), fica 0,36 m acima da base. Depois que ele cai na mesa, continua nela até alguém guardar.
- **`balaoMensagem(largura, altura, cor, linhas, tinta)`:** o balão de resposta, para pregar nas fichas ou sair do celular.

**Na loja de vestidos:** a pessoa fica em pé em [-0,85, 0, -0,1], com o giro 0,5, e o Claude em cima do `pufe_redondo` (escala [0,84, 1,4, 0,84]), em [0,9, 0,42, -0,2], com o giro -0,5. O vestido da história vai num `manequim()` no meio, em [-0,12, 0, -1,5]. O plano que mostra a porta com os dois na borda é [-0,5, 1,7, 5,7] olhando [0,17, 1,18, -0,8], com lente de 41; nele, afaste o Claude uns 0,24 m para a direita. A porta abre em uns 9 quadros: ponha o sino (`tone-ding-high`) e uma mola no `sino(a)`. **As partes servem em qualquer cena:**

- `vestidoFesta(cor, { corte, laco, alto })`: vestido oco, em malha, com pregas. `corte`: `"princesa"`, `"sereia"` ou `"reto"`. `pose({ lado, tras, passo, forca, abre, inclina, quadril })` o deforma; chame em todo quadro. `arara([[cor, corte, altura], ...])` pendura vários, de lado;
- `vestidoQueAnda(vestido, { casa, sai, ida, volta })`: ele rebola, se agacha, pula do manequim, anda pela `ida` e, com a `volta`, vem correndo e pula de volta. A `batida` vai nos `pousos`, e os passos saem do `andado(f, "ida")` no `passos()`. Depois que ele sai, o manequim continua vazio em todos os planos, até a volta. **Vestido em cima do manequim precisa de folga quando se mexe:** justo, o busto fura a cintura e o decote; o `vestidoQueAnda` já alarga sozinho;
- `etiquetaValor({ titulo, dia, valor, casas, limite })`: a etiqueta em que o número rola a cada passo e trava. `contar(n, valor, forca, trava)`: troque o `n` junto com o `valor`, senão a tela mostra o dia de um com o preço do outro. `prender(q, camera)` a pendura na cintura do vestido, virada para a câmera, com o que o `posar` do `vestidoQueAnda` devolve. No plano de perto, a etiqueta acaba acima da legenda (1500 px);
- `tabletBotao({ titulo, itens, botao })` e `maoAponta(pele, manga, { punho, unha })`: o dedo parado em cima do botão. O tablet fica deitado (giro x de -1,27), a câmera olha de cima, e a ponta do dedo vai a uns 4 cm da tela, ao lado da palavra, e não em cima dela. A mão entra e sai em arco, devagar;
- `carimboPalavra(cor, borracha, ["NÃO", "DEVOLVE"])`: para dois carimbos que esperam uma decisão no ar. Ao lado da cabeça, deixe-os a 150 px da borda. O que fica no ar precisa de um fim: os dois batem no papel quando a decisão sai;
- `fitaMetrica()`: a fita no pescoço, filha do `boneco_tronco`, no corpo médio.

**Na praia:** a pessoa fica em pé em [-0,74, 0, 0], com o giro 0,5, e o Claude em cima da `caixaTermica()`, em [0,95, 0,34, -0,12], com o giro -0,5 (a caixa em [0,95, -0,04, -0,12]). A água fica em z < -2,2, atrás deles. Os planos que funcionam: os dois, de frente, [0,05, 1,55, 6,1] olhando [0,08, 1,15, 0], com lente de 40; a areia de cima, [0,05, 2,65, 5,3] olhando [0,05, 0,42, 0,78], com lente de 41 e a legenda em 1545 px; visto do mar, [0,13, 1,5, -6,3] olhando [0,13, 0,86, -0,3], com os dois girados para lá; e de costas, para os fogos, [0,13, 1,0, 6,0] olhando [0,11, 2,05, 0], com lente de 44. No `posar`, `pes` leva os dois pontos em que a espuma contorna quem está na água ([x, z, raio]: 0,3 para a pessoa e 0,62 para a caixa). Roupa branca mostra a trama do tecido: para ficar lisa, tire o `map` dos materiais `roupa`, `roupa2` e `calca` e baixe o `normalScale` para 0,22. **As partes:**

- `escritaNaAreia("250", { x, z, altura, estica, traco, de, ate })`: qualquer texto em maiúsculas, com número, acento e `. , ! ? + - % $ /`. Com `de` e `ate`, ele se escreve entre os dois quadros, e saltam grãos do traço; `ponta(f)` diz onde está a ponta, para o `graveto()` ou o `lapisGrande()` seguirem, com o `apontar(objeto, ponta, mao)`, e `toques` traz os quadros de cada traço, para o som. Deixe o texto com até 1,2 m de largura, senão ele sai do quadro em pé. Ele cabe na área de 2,2 x 1,5 m em volta de z 1,12, e a praia avisa se passar;
- **a onda que apaga e revela:** `const R = ondaQueRevela({ cobre, mostra })`, e `praiaNoite({ antes: [a, b], depois: [[a, "seca"], c], ondas: [R.onda], troca: R.troca })`. A troca acontece debaixo da espuma. O que está em `depois` sai branco, com a espuma presa no sulco, e é isso que se lê de noite no celular; `"seca"` é o que a onda não alcançou e continua escuro: deixe em z 1,45 ou mais. O que é apagado e o que aparece ficam em z de 0,8 a 1,0. Faça num plano só, sem corte, com quem fala no quadro: é o que faz entender que uma coisa virou a outra;
- `new Fogos([{ f, p, cor, cor2, tipo, r, sobe, forte }])`: serve em qualquer cenário aberto; na praia, vai em `fogos`, e ganha o reflexo e a luz na areia. `f` é o quadro em que abre; `tipo`: `"bola"`, `"chorao"`, `"anel"` ou `"dupla"`; `p` a uns 45 m, de 13 a 21 m de altura. Deixe 9 quadros ou mais entre um e outro: a luz sobe e cai devagar, e a tela não pisca. **É o pico do vídeo:** deixe de 1,5 a 1,8 s sem voz para o primeiro, com o som na altura da fala (`celebration-fireworks` e `boom-hit-strong`, com `ganho` de 5 a 9 e `tipo: "contato"`), e baixe os seguintes, que ficam embaixo da voz. Quando a câmera vê os dois de frente, com o mar atrás dela, passe `luzFogos: 2.7`;
- `listaQueDesenrola({ titulo, itens, comprimento, metros })`: o papel escrito dos dois lados, preso numa vara, que cai da mão, dobra no chão e corre para trás, com uma faixa de fita métrica a cada metro. `posar({ vara, solto, agua, f })` em todo quadro: `solto` vai de 1,1 m ao `comprimento`. Escreva um item diferente em cada linha: são uns 9 por metro. O melhor plano dele desenrolando é o visto do mar. Papel que alguém segura só aparece junto com quem segura: sozinho, flutua;
- `varaLevada(f, sai, casa, agua)`: a onda arranca a lista da mão e leva para o mar. Ponha uma onda que chegue junto: `{ s: sai - 25, ate: 0.75, sobe: 24, fica: 4, desce: 84, espuma: 1.15, crista: 0.3 }`;
- `velas: [de, ate]` acende uns 46 barquinhos de papel com vela no mar, um por um. O `chapeuPanama(kit, claude, { cor, fita })` já veste o Claude. A `tocha(x, z, altura, semente)` serve em qualquer lugar: chame o `posar(f)` dela.

O kit não tem som de mar: ponha o seu em `sons/`, bem baixo, no vídeo inteiro.

**Duas vozes no mesmo volume:** antes da cena, meça o volume de cada personagem, só nas falas dele (o `ebur128` do ffmpeg dá em LUFS), e compare. O `voz` não iguala: uma voz da biblioteca pode sair 10 dB abaixo da outra. A diferença fica em até 1 dB, e as falas curtas ("Três.") também são medidas. Corrija só com ganho; voz que já nasce baixa e abafada, troque.

**Vaso oco no Blender:** `cuba()` (em `estilo.py`) faz qualquer vaso com parede, fundo e o lado de dentro mais escuro, redondo ou retangular, e `tampa_rente()` faz a tampa. A tampa tem a largura exata da boca e nenhuma quina embaixo: 1 cm para fora já vira tracejado no contorno.

**Cenário novo**, quando nenhum serve, segue o que os três têm:

- **um lugar que se reconhece**, com as coisas que existem nele (num depósito, estantes e caixas; numa cozinha, bancada e panelas), em volta das áreas onde a ação acontece e nunca na frente da câmera;
- **o fundo fecha o quadro**: parede, estantes, prédios ou o escuro da neblina; nada de horizonte vazio;
- **luz de cena com a fonte à vista** (a lâmpada, a luminária, a janela), quente contra o frio do recorte, e o resto mais escuro;
- **chão com textura** (`pisoTextura`, com rejunte, manchas e grão), nunca liso;
- **ar**: poeira na luz (`PoeiraNoAr`), neblina que apaga os fundos, um volume de luz (`volumeDeLuz`). Nunca um cone chapado com borda: na folha, ele vira uma fileira de triângulos amarelos no alto de todo quadro;
- um look que combine (o `interior`, o `noite`, o `estudio`, ou um novo em `mundo.ts`).

Monte com as peças do kit e as partes do `cenarios.ts` (`pisoTextura`, `cidade`, `lua`, `cordaoDeLuzes`, `PoeiraNoAr`), e faça no Blender a peça que faltar (ver "Peça nova no Blender"). Um cenário que deu certo vira função no `cenarios.ts`, para o próximo vídeo.

**Na conferência dos quadros, pergunte: o cenário parece acabado e tem cara de lugar?** Se parece um fundo provisório (o gramado vazio, o chão liso, o céu sem nada), ainda não está pronto. **E a luz fica parada dentro do plano?** Compare cada quadro com o de 6 quadros antes, com a diferença ampliada umas 7 vezes: contorno andando é a câmera; área grande clareando ou escurecendo é a faixa de luz do depósito.

## Na tela

- **Regras de tela do produto:** nada importante a menos de 150 px das laterais nem acima de 220 px. O selo do título fica em 236 px, o contador em 372 px (430 px quando o título tem `sub`, a linha de baixo) e a legenda em uns 1330 px. A câmera deixa o rosto e a ação fora dessas faixas enquanto elas estão na tela.
- **O enquadramento:**
  - os olhos do protagonista ficam entre 700 e 1000 px de altura;
  - os 120 px da direita ficam livres (os botões do Reels);
  - nada nítido sai cortado pela borda; perto da borda, só o que está desfocado em primeiro plano;
  - nada passa por cima do selo do título: o que é alto e fica atrás (uma placa, um prédio) aparece só nos planos em que não cruza o selo.

  Confira com `node scripts/quadros.mjs 1.2,5,9 --guias`, que desenha as faixas em cima do quadro: laterais e topo em vermelho, olhos em verde e selo e legenda em branco.
- **O título do bloco** fica no topo, num selo escuro com o rostinho do Claude. Logo abaixo vem um **contador**, quando há número (TAREFA 57% → 100%), que treme numa batida.
- **A legenda** mostra de 1 a 3 palavras por vez, cada palavra entrando quando é falada. É branca e grossa, com contorno escuro, e as palavras de `destaques` saem na cor de destaque da legenda da pessoa. Cores e fonte vêm do `meu-estilo/marca.json`. Com `"modo": "palavra"`, a legenda mostra uma palavra só, com troca seca.
- **A tela de programa segue a tela de verdade.** Quando o vídeo ensina uma ferramenta, os textos das janelas são os da ferramenta real: copie o comando, a saída e o endereço como aparecem nela (do README, da documentação ou de um print), sem inventar menu nem mensagem. Para a janela por cima da cena, o `Cartao.tsx` tem `JanelaTerminal({ titulo, linhas, digita })` (o terminal, com a linha que se digita) e `JanelaNavegador({ url, children })` (a janela do navegador com a barra de endereço). Na tela de uma peça 3D (o `computador_tela`), desenhe com o `escrever`.
- **O acabamento é fixo** (`src/motor/Palco.tsx`): contorno, sombra de contato, desfoque, brilho, tone map e tratamento de cor, com um granulado bem fraco e um dither no céu, que mudam a cada quadro para o degradê não virar degraus depois da compressão. A cena escolhe o look: `LOOKS.tarde` (o fim de tarde do `/btw`), `LOOKS.dia`, `LOOKS.noite` (o terraço), `LOOKS.interior` (o depósito) ou `LOOKS.estudio`.
- **A luz é pensada para o personagem em cada plano.** Com `luz: "frente"` no que o `posar` devolve (o padrão), a luz principal gira com a câmera e fica de três quartos pela frente do assunto. O laranja do Claude fica laranja, e não tijolo como no contraluz, e a sombra cai para trás. O recorte frio fica sempre atrás. Com `luz: "contra"`, o sol fica onde o look manda: serve para um plano aberto de fim de tarde.
- **Os materiais se diferenciam:** plástico (capacete, cone, placa, baú, amarelo) com verniz; o Claude, a pele e a roupa foscos, com um brilho aveludado na borda (sheen); madeira bem fosca. Branco, papel e nuvem ficam em `#e8e3da` ou abaixo, para não estourar. Peça nova usa `mat(..., coat=0.5)` para plástico e `sheen=0.35` para personagem (`estilo.py`).
- **O chão tem pouco peso:** no mundo ao ar livre, verde menos saturado, manchas grandes de valor, mais escuro longe da ação, tufos em grupos e terra batida onde a ação acontece (`chao({ livres, terra })`). Dentro de um lugar, o piso com textura do cenário.
- **Placa e papel recebem a luz:** o `escrever` numa `_face` e a `placaTexto` pintam só as letras sobre a peça, como tinta, com luz e sombra. A `_tela` acende sozinha.

## Câmera e movimento

Os [princípios de movimento](../referencias/animacoes.md#princípios-de-movimento) e a conferência dos quadros valem aqui como em qualquer estilo. As ferramentas do kit:

- **A câmera tem operador:** um balanço de mão bem leve em todo plano, e o olhar chega um pouco depois da posição nos deslizes. A sacudida dos impactos é ruído suave em três eixos, mais giro que deslocamento, decaindo em 10 quadros.
- **Para personagem, `fov` 42 a 46** com a câmera mais perto: o quadro em pé fica menos estreito e o fundo ganha profundidade.
- **A câmera** (`src/motor/camera.ts`):
  - corte seco (`corte: true`) só nos saltos grandes, de lugar ou de bloco da fala;
  - o resto é deslize de 18 a 40 quadros;
  - **todo plano empurra devagar** (`empurra`, de 0,15 a 0,35 % por quadro): plano parado parece congelado;
  - inclinação de 2 a 4 graus (`roll` de 0,03 a 0,06);
  - sacudida nos impactos (`SACUDIDAS`, de 0,4 a 1);
  - o foco segue o assunto (`FOCOS`): `cInf` 0 nos planos abertos, de 8 a 12 nos médios e de 13 a 16 de perto. Nos cortes, o fundo abre um pouco mais sozinho.
- **Entrada com antecipação, arco e achatar:** `pulo({ de, para, inicio, dur, altura }, peso)` (de `contatos.ts`), declarado no topo do `cena.ts`, devolve a função do quadro. A peça agacha antes de saltar, faz um arco (x e z desaceleram, a altura sobe e desce), estica na descida e achata ao pousar, e o pulo já registra o som da decolagem e do pouso. O `entra()` faz o mesmo sem som e devolve também `decola`, `pouso` e `altura`.
- **No pouso:**
  - `Poeira` (a nuvem);
  - `Lascas` (4 a 8 pedacinhos sólidos que saem em arco e quicam uma vez), só nos pousos pesados;
  - `sombraBolha()`, o disco escuro e macio debaixo de quem pula, que encolhe e clareia com a altura: `bolha.posar(x, z, altura)`.
- **Comprimir e esticar mantém o volume:** no `achata()`, a largura é 1/raiz(altura).
- **As partes presas balançam:** com `pouso`, `susto` ou `sacode` (a parada de uma corrida), o `animarClaude` faz o capacete, o crachá e os braços balançarem e assentarem (`mola()` em `tempo.ts`). Tudo o que estiver pendurado no `claude_corpo` balança sozinho.
- **O piscar é assimétrico:** fecha em 3 quadros e abre em 6. Ele também pisca na virada do olhar: passe em `viradas` os quadros em que o olhar muda de alvo (o piscar na virada é o que faz o olho parecer pensar).
- **Achatar** (`achata(f, toque)`) e **antecipar** (`antecipa(f, inicio)`) servem para o resto: a tampa que bate, o cadeado que cai, o botão.
- **Personagem vivo:** `animarClaude(claude, f, { olhar, aceno, aponta, comemora, susto, tonto, anda, pouso })` e `animarPessoa(...)`. Os dois respiram, piscam e mexem os braços sozinhos. Use `olharPara(claude, ponto)` para o olho seguir o que entra na cena.
  - Cada quadro é calculado do zero: o `tonto` gira os olhos e eles voltam ao lugar sozinhos quando ele acaba (passe o quadro em que começa; passa em uns 4 s).
  - O braço do Claude é um toco. No `aceno`, ele cresce, sobe por cima da cabeça e o corpo balança junto, para o aceno se ver; confira no quadro se o braço aparece.
  - **O achatar soma:** o `pouso` do `animarClaude` já achata o corpo. Se a peça inteira também achata com o `pulo`, os dois se somam e o Claude vira panqueca. O motor limita o corpo a 30% de achatamento; na peça, use só uns 60% do achatar do pulo: `escalar(claude, [lerp(1, e.escala[0], 0.6), lerp(1, e.escala[1], 0.6), lerp(1, e.escala[2], 0.6)])`.
- **Escala real:** porta de 2,1 m, mesa de 0,75 m, pessoa de 1,8 m e o Claude de uns 1 m. Quando algo precisa ser protagonista (um celular, uma lupa), aumente essa peça e só ela, e diga no `movimento.md`.
- **O quadro em pé é estreito:** a 7 m da câmera, com o `fov` 38, cabem só 2,7 m de largura. Um Claude (1 m) e uma prancheta lado a lado pedem uns 8 m de distância; os três modelos no pódio, uns 11 m. No primeiro vídeo, quase todo plano saiu perto demais na primeira tentativa: comece longe e aproxime.
- **Cada lugar da história num canto do mundo, a uns 12 m dos outros.** Câmera de um lugar não pode passar por dentro de outro: no primeiro vídeo, o plano das esteiras atravessou o crachá do lugar do menu, e o quadro ficou todo creme.
- **O que bloqueia a visão sai da frente:** árvore ou peça a menos de 2 m da lente vira borrão cortado na borda. A `natureza` deixa um raio livre e aceita pontos a `evitar`; o `deposito` não põe estante nas áreas `livres` (inclua nelas os lugares por onde a câmera passa).
- **O personagem não fica atrás do que abre:** tampa, porta ou tela que se abre para trás cobre o rosto de quem está atrás. Ponha o personagem ao lado, na diagonal, e confira o quadro com a tampa aberta.
- **Plano aberto mostra o protagonista:** no plano de cima, o Claude não pode virar um ponto. Suba só o necessário para caber a ideia e confira no quadro de tamanho cheio se ele ainda se lê (no vídeo do graphify, ele foi aumentado 1,25 vez e os planos de cima desceram de 19 m para uns 11 m).

## Peça nova no Blender

Use o kit primeiro. Muita coisa sai de uma peça do kit com outra cor (`peca(kit, "pessoa", { cores: { roupa: "#c84b3c" } })`), de duas peças juntas (o computador na mesa) ou das peças do three.js (uma caixa com texto). **Fabrique uma peça nova quando o vídeo pede um objeto que é o assunto da frase** e que não sai disso: o produto que o vídeo mostra, um animal, um veículo, uma máquina da metáfora.

1. O Blender é gratuito (blender.org). Ele só é preciso para peça nova; as do kit já vêm prontas.
2. Copie `blender/peca_nova.py` do projeto, troque o `NOME` e a função `construir`, e rode `node scripts/blender.mjs blender/minha_peca.py`. Leva segundos. A peça sai em `.projetos/NOME/pecas/` e entra no vídeo sozinha; se tiver o nome de uma peça do kit, vale por cima dela.
3. As regras estão no começo do `estilo.py`:
   - metros e escala real;
   - pivô no chão (o `exportar` assenta a peça sozinho e mostra o tamanho);
   - frente para -Y no Blender;
   - cantos chanfrados;
   - materiais da paleta, pelo nome;
   - juntas em "empty" no ponto de giro;
   - nenhum vão estreito: duas partes com a frente alinhada e de 2 mm a 4 cm de espaço entre elas (porta com porta, gaveta com gaveta, tábua com tábua) viram um filete tracejado, e o `blender.mjs` reprova. Encoste, afaste mais de 4 cm, ou faça uma frente só com o vão pintado (`tinta_*`). Plataforma e tampo são uma tábua só;
   - nenhum degrau raso: uma parte encostada noutra que avança de 0,4 a 10 cm sobre ela (painel ou porta saliente, listra, janelinha, placa colada) vira tracejado no contorno, e o `blender.mjs` reprova. Detalhe fino de superfície (vão de porta, janela de forno, boca de fogão, faixa) é **pintura**: uma placa rente de 4 mm com material `tinta_algumacoisa`, que o kit deixa sem contorno. Relevo de verdade avança mais de 10 cm;
   - telas e placas em nós terminados em `_tela` ou `_face`, sempre em pé e com a frente para -Y (o `escrever` desenha na frente da caixa da face; uma face deitada sai sem texto). Texto que fica deitado, como o topo de uma tecla, vai num plano do three.js por cima da peça;
   - material com nome próprio, que não exista na paleta nem em outra peça do kit: o kit pinta pelo nome, e um `robo` numa peça nova saiu com as cores do robô do kit.

   Monte com caixas, cilindros e esferas chanfrados (`box`, `cyl`, `sphere`, `tube`, `extrude`), como as peças do `pecas.py`.
4. Confira com `node scripts/vitrine.mjs minha_peca`, que gera `out/vitrine/minha_peca.jpg` no acabamento do estilo. Nada de texto modelado com fonte do sistema: o texto vai pelo `escrever`.

Cenas inteiras não são renderizadas no Blender. Com o three.js, a sincronia com cada palavra, a legenda e a câmera ficam no mesmo código, e o render leva segundos em vez de horas.

## Som

Sem música. **Todo contato tem som**: pulo, pouso, passo de corrida, caixa, tampa, mola e batida. Um contato mudo incomoda (o dono, no primeiro vídeo: "quando os Claudezinhos pulam em cima da coisa e não faz nenhum som").

- **O motor põe o som do contato sozinho.** Declare no topo do `cena.ts` (fora do `construir` e do `posar`):
  - `pulo(...)`: decolagem e pouso;
  - `passos((f) => distancia(f), de, ate)`: um toque a cada passo, só nos planos em que quem corre aparece;
  - `batida(f, "leve" | "medio" | "pesado")`;
  - `caixa(f)`, `tampa(f, "abre" | "fecha")` e `mola(f)`.

  Esses sons entram sozinhos com os `EFEITOS` da cena, que ficam só para o que não é contato (o whoosh da câmera, a placa que acende, o contador, a escrita).
- **Todo grave leva uma camada aguda.** O alto-falante do celular perde quase tudo abaixo de 200 a 300 Hz: o "impact-heavy" sozinho vira nada, e o pouso parece mudo. A `batida` já toca o grave e um agudo curto juntos.
- **O tom varia sozinho** de 0,92 a 1,08 a cada vez, para o mesmo som não repetir igual. `tom: 1` fixa.
- **A régua vem da fala medida:**
  - o `preparar.mjs` mede a fala (a mediana das janelas de 100 ms com voz, as mesmas do `escutar`) e o pico de cada efeito;
  - o `Som.tsx` põe o pico do contato uns 9 dB abaixo da fala, o som curto (whoosh, swish, brilho) uns 13 dB abaixo e o contínuo (mais de 0,9 s: escrita, contador, ligar) uns 20 dB abaixo;
  - o `ganho` de cada efeito e o `"efeitos": {"ganho": 0}` do `curta.json` ajustam por cima.
- **Confira com o `escutar`, e no celular, com som.** A coluna "pico-voz" do `escutar` compara com a voz naquele instante. Quando o efeito cai numa pausa, ela dá um número alto que não quer dizer nada: compare com a fala em geral, que o `preparar` mostra em `src/gerado/config.json` (`"voz"`).
- **Som curtíssimo não toca:** no vídeo do graphify, o `click-button-firm` (20 ms) saiu mudo no render (a escuta deu AUSENTE). Use um clique com mais corpo, como o `click-mouse-firm`, e confira na escuta.
- **Arquivos próprios:** os sons que o kit não tem vão em `.projetos/NOME/sons/` e entram como `"sons/arquivo.wav"`, também na régua. Para gerar um, use `python .ferramenta/sistema/editar.py efeito "descrição em inglês" --saida .projetos/NOME/sons/nome.wav`.

## Estilo Conversa

Uma variação do Curta 3D (2026-11-20): **dois personagens conversando**, num cenário com cara de lugar. O padrão é o boneco da pessoa com o Claude, mas os dois lados são escolha de quem faz o vídeo (ver "Quem conversa"). O que muda em relação ao curta comum:

- câmera de plano e contraplano;
- rosto que reage e boca que fala;
- cartões de vidro escuro no alto;
- duas vozes;
- legenda perto do rosto de quem fala.

O roteiro é uma conversa de verdade: cada fala responde à anterior, e a dúvida do público vem na boca do boneco. A numeração ("1 · /clear") fica só nos cartões. Exemplo: o vídeo "O que realmente gasta o limite do Claude Code", do Vitório.

- **Quem conversa (pergunte antes do roteiro).** Os dois lados são escolha da pessoa:
  - o boneco dela com o Claude (o padrão, quando ela não disser);
  - o boneco dela com outro boneco: um cliente, um chefe, um amigo, uma criança;
  - o boneco dela com um bicho ou um objeto que fala: um gato, um robô, uma xícara;
  - dois personagens sem o boneco dela.

  Pergunte numa linha, com o padrão já sugerido ("A conversa é você com o Claude, ou com outro personagem?"). Grave a resposta no roteiro. O exemplo `molde/exemplos/conversa.tsx` troca os dois lados em `A` e `B`, logo no começo.
  ![Corpos e roupas feitos só pela ficha](imagens/conversa-elenco.jpg)
- **Boneco humano novo** sai do `boneco(kit, ficha)`, sem Blender. Com a ficha dá para fazer pessoas bem diferentes (a imagem acima):
  - cabelo: `"padrao"`, `"curto"`, `"topete"`, `"longo"` (risca no meio, até o ombro), `"coque"`, `"cacheado"` (volumoso, com a calota, a nuca, as laterais e uns 70 cachos em mola por cima, e os cachinhos da franja na testa) ou `"careca"`, na `corCabelo` (grisalho é `#d8d4cc`; a sobrancelha, a barba e o bigode usam a mesma cor);
  - pele em qualquer tom (`pele`), `cilios`, `barba`, `bigode`, `oculos` (e `corOculos`), `bone`, `fone`;
  - **o corpo:** `corpo: "magro" | "medio" | "gordo"` escolhe a peça (`boneco_magro`, `boneco`, `boneco_gordo`), com os mesmos nós e opções.
    - O **magro** tem tronco e ombros estreitos, braços e pernas finos e o rosto mais fino.
    - O **gordo** tem a barriga redonda que avança na frente e dos lados, tronco mais curto e largo, pescoço, braços e pernas grossos e o rosto cheio, com bochecha, queixo redondo e papada leve.
    - A roupa acompanha: a barriga é fundida no corpo de cada roupa (sem a emenda de uma bola encostada), e os botões da camisa, o zíper da jaqueta e o bolso do moletom seguem a curva dela.
    - `altura` vai de 0,85 a 1,15 (1 é a pessoa média) e escala tudo.
    - Com a câmera andando devagar, o tecido da barriga deu 2,5 de tremido, igual ao do moletom médio (2,2).
    ![Os corpos lado a lado e no close](imagens/conversa-corpos.jpg)
  - **a roupa de cima:** `cima: "moletom"` (o padrão), `"camiseta"` (manga curta, gola redonda), `"camisa"` (social: colarinho, botões e cinto), `"blazer"` (terno: as duas frentes com lapela e a camisa no V), `"jaqueta"` (gola em pé, zíper, bolsos, ribana) ou `"vestido"` (corpo e saia rodada numa peça, com faixa);
  - **a de baixo:** `baixo: "calca"` (o padrão), `"shorts"` (com a perna à mostra) ou `"saia"`; com o vestido, não conta;
  - **o calçado:** `calcado: "tenis"` (o padrão), `"social"` (com salto e fivela), `"bota"` (cano até a canela) ou `"sandalia"` (o pé à mostra);
  - as cores de tudo isso pela `roupa`, `detalheRoupa` (a gola, os punhos, a camisa do terno, os botões), `calca` (a calça, o shorts e a saia) e `sapato`, e o que vai bordado no peito (`peito`, uma palavra de até 4 letras, no moletom, na camiseta e na jaqueta, onde vai menor, do lado do zíper). O tecido usa a textura assada do kit (a que não tremula de longe);
  - `idade: "crianca"`: a peça `boneco_crianca`, com proporção de criança (cabeça grande, rosto redondo, olhos grandes com brilho, nariz e boca pequenos, bochecha, membros curtos) e as mesmas roupas.

  **A régua acompanha a ficha:** o ator de todo boneco é `ator(rostoDoBoneco(ficha), posicao, rotacao)`. Ele dá a altura dos olhos e da boca da criança e da `altura`, e abre o close para o cabelo volumoso caber (o cacheado e o coque).

  Personagem fixo (o do perfil) precisa de uma marca que mude a silhueta (o fone, o boné); o convidado, não.
- **Personagem que não é humano** (um gato, um robô, uma xícara) é uma peça nova no Blender (ver "Peça nova no Blender"), com o **contrato do rosto**, para o `dialogo()`, a régua e o `conferir.mjs` funcionarem com ele como com os outros:
  - **os nós do rosto**, com o nome da peça na frente: `NOME_boca` (o pivô no meio da boca; a escala na altura é a abertura da sílaba), `NOME_olhoE` e `NOME_olhoD` (a escala na altura pisca e muda com a emoção). Opcionais: `NOME_sobrancelhaE/D` (sobe e gira com a emoção), `NOME_pupilaE/D` (segue o olhar), `NOME_cabeca` (o pivô no pescoço: acena ao falar) e `NOME_bracoE/D` (o braço, a pata ou a asa, com o pivô no ombro: balança, gesticula um pouco ao falar, dá de ombros, aponta, abre as mãos e acena, com os mesmos `ombros`, `aponta`, `maos` e `aceno` do boneco) e `NOME_dedoD` (o dedo, a ponta fina, o dedinho da pata ou a pena da asa, no braço direito: o kit esconde e mostra só no `aponta`; deixe acima do chão, senão a peça sobe ao ser assentada);
  - **as alturas**, medidas no Blender e registradas na cena: `registrarRosto("gato", { olhos, boca, face, meioOlho, tamanho })`. São os olhos e a boca (m, do chão), quanto a cara fica à frente do centro da peça, metade da altura do olho e o `tamanho` do close (a largura da cabeça mais uns 25%: a cabeça de 0,6 m usa 0,74). Isso entra no `ROSTO` e na régua;
  - **na cena**: `peca(kit, "gato")`, `ator("gato", posicao, rotacao)` no `dialogo()` e `animarRosto(gato, "gato", f, { quem, emocoes, olhar, viradas, semente })` no `posar`. Ponha a peça na lista `pecas` do `curta.json`;
  - **a receita**: rosto grande e de frente (os olhos e a boca na mesma face, virada para -Y no Blender), olhos e boca em cor que contrasta com a cara (no robô, ciano aceso na tela escura), sobrancelha logo acima do olho, dentro da cara (fora dela, some na borda), e o resto do corpo simples. Confira com `vitrine.mjs` e com quadros soltos de um close: a boca abrindo numa sílaba, um piscar, uma emoção e o `conferir.mjs` passando na régua.

  - **o pelo e a pena** usam o tipo `pelo` do kit (materiais `pelo*` e `pena*`): tufos curtos e largos, de pouco contraste, todos para o mesmo lado. Pelo fino de verdade fica menor que um pixel no plano aberto e tremula; medido com a câmera andando, o pelo do gato deu 3,2 de tremido (o limite é 4,0), só nas bordas, que é o movimento. Bigode é tubo de 6,5 mm, não fio: mais fino, ele serrilha.

  Prontos no kit, para usar ou para copiar a receita: `gato`, `coruja` e `robo` (`{ tipo: "gato" }` no `B` do exemplo de conversa). Todos falam, piscam, mudam com a emoção, gesticulam e passam na régua (a coruja no lugar do Claude, conferida pelo `conferir.mjs`).
  ![A coruja numa conversa](imagens/conversa-coruja.jpg)
  ![Os bichos e a criança falando e piscando](imagens/conversa-bichos.jpg)
  ![Os gestos, o cacheado e a criança ao lado do adulto](imagens/conversa-gestos.jpg)
  ![O robô falando, com emoção e piscando](imagens/conversa-robo.jpg)
- **As vozes:** cada fala numa linha, com `[nome]` no começo, e `[pausa 0.5]` onde a conversa respira. **Fala curta vai com a frase completa:** meia frase ("Se precisar...") sai com o tom no ar, mesmo com ponto final; "Se precisar, até ele." fecha. O `"vozes"` do `meu-estilo/marca.json` leva uma voz para cada nome (`[claude]`, `[gato]`, `[cliente]`): para o Claude, uma voz calma e um pouco mais aguda que a da pessoa; para um personagem novo, escolha uma voz no catálogo da ElevenLabs (ver [voz-de-ia.md](../referencias/voz-de-ia.md)) e **teste com uma frase curta dele antes de gerar a conversa inteira**: a voz de um gato, de um robô ou de uma criança que não convence estraga o vídeo todo. A palavra da tela (`/clear`, `CLAUDE.md`) vai no texto como aparece; o jeito de falar ("barra clír") vai no `pronuncia.md`, ao lado do texto. Depois de gerar, transcreva as falas com comandos para conferir. **Com a voz da pessoa** (ou de quem ela chamar para o outro personagem), o mesmo texto marcado vai para `python .ferramenta/sistema/editar.py falas-gravadas .projetos/NOME/texto.txt AUDIOS... --saida .projetos/NOME/corte`: um áudio só com as duas vozes, lido na ordem do texto (quem fala sai da ordem das falas); um áudio por personagem, com o nome dele no arquivo (`eu.m4a`, `claude.m4a`, iguais aos nomes entre colchetes); ou um por fala, na ordem (o mais seguro numa conversa longa). Sai o mesmo `palavras.json`, com `quem` e `fala`, e as duas vozes no mesmo volume. O `palavras.json` sai com `quem` e `fala` em cada palavra, e o motor usa isso para a boca, para a câmera e para a legenda.
- **O boneco da pessoa:**
  - é a peça `boneco`, de blocos, com rosto que fala, montada por uma ficha (`motor/rosto.ts`): `boneco(kit, { pele, cabelo: "padrao" | "curto" | "topete" | "longo" | "coque" | "cacheado" | "careca", corCabelo, cilios, idade, oculos, corOculos, barba, bigode, bone, corBone, fone, corFone, peito, corPeito, roupa, detalheRoupa, calca, sapato })`;
  - **todo personagem fixo precisa de uma marca que mude a silhueta**, como o boné da referência: um acessório grande (o `fone` no pescoço, o `bone`) na cor da marca. Texto no peito (`peito`) é opcional, com uma palavra curta: sem ele, a roupa fica lisa;
  - a ficha da pessoa fica no `cena.tsx` do projeto (ou em `meu-estilo/`, para usar sempre);
  - a do Vitório é `FICHA_VITORIO`: óculos de armação preta grossa, cabelo `"padrao"` (o curto com franja penteada para o lado), fone grande verde-limão (`#c8f560`) no pescoço e moletom grafite com "IA" bordado em verde-limão.
- **O Claude que fala:** é a peça `claude_rosto`, o Claude com boca, olhos felizes ("^ ^") e bochecha corada.
- **O Claude laranja à noite:** a luz principal da noite é a lua, fria, e laranja sob luz azul vira vinho escuro. O `LOOKS.noite` dá ao Claude um pouco da própria cor (`claudeProprio: 0.26`, em `mundo.ts`), e ele segura o laranja da marca em todo plano. Look novo para a noite leva o mesmo campo.
- **O volume do Claude** (vale para todo Claude do kit), para ele não parecer um bloco de plástico chapado:
  - bisel largo e redondo (0,17 m), que pega a luz na quina;
  - a cor um pouco mais clara no alto e mais escura na base, como a luz do céu e o chão;
  - material de verdade, assado no Blender (`pecas/blender/texturas.py`, que grava a cor, a aspereza e o relevo em `pecas/texturas/`): metal escovado, com riscos finos na horizontal, manchas largas e o brilho quebrando onde a aspereza muda. O moletom e a calça usam o tecido assado (trama e fiapos) e a pele, a pele assada (poros e manchinhas). O `preparar.mjs` leva as texturas e o `kit.ts` põe cada uma pelo nome do material; sem elas, o kit cai na textura desenhada no canvas;
  - olhos envernizados, que pegam um brilho;
  - o recorte frio por trás, mais forte no close (`mundo.ts`);
  - a sombra de contato do N8AO e do sol no chão.
- **O apontar se lê de frente** (o boneco e todo personagem com braço, pata ou asa): o braço direito (o do lado direito do quadro) sai na diagonal, para a frente e para o lado do que ele aponta; o dedo aparece; a cabeça e o corpo viram um pouco para lá e os olhos vão junto. Antes, o braço ia reto para a lente e, de frente, parecia só subir para o lado. Aponte para o lado em que está a coisa (o cartão, o outro personagem); se ela está do outro lado, gire o personagem na cena.
  ![O apontar de cada personagem, de frente, de três quartos e no close](imagens/conversa-apontar.jpg)
- **O rosto** (`motor/rosto.ts`):
  - `animarBoneco(b, f, { quem, emocoes, olhar, viradas, ombros })`: a boca abre em cada sílaba da fala de `quem`, mais nas vogais abertas, e estreita no "o" e no "u" (`motor/fala.ts`);
  - a sobrancelha segue a emoção (`neutro`, `bravo`, `surpreso`, `duvida`, `sem_graca`, `feliz`, `pensando`), passando de uma para outra em 6 quadros;
  - pisca na virada do olhar, dá de ombros (`ombros`), aponta (`aponta: [de, ate]`) e abre as duas mãos (`maos: [de, ate]`). Ponha um ou dois gestos de mão por vídeo, nas perguntas e nas objeções;
  - `animarClaudeFala(c, f, { olhos: [[quadro, "feliz"]], bochecha: [[de, ate]] })`.
  - **A emoção está no rosto, não nos braços.**
- **Os atores:** `ator("boneco" | "claude" | "robo" | o nome registrado, posicao, rotacaoY)` (em `dialogo.ts`; para a criança, `ator(rostoDoBoneco(ficha), ...)`) devolve o rosto, a frente, o tamanho do close e a altura dos olhos e da boca, que vêm de duas constantes exportadas:
  - `ROSTO`: os olhos e a boca de cada peça, do chão. O boneco tem os olhos a 1,36 m e a boca a 1,15 m. O Claude (e o `claude_rosto`) tem os olhos a 0,75 m e a boca a 0,56 m;
  - personagem novo entra no `ROSTO` com `registrarRosto` (ver "Personagem que não é humano");
  - `TAMANHO`: o tamanho que enquadra o close sem cortar. O boneco usa 0,74 (com 0,6, a cabeça saía cortada) e o Claude 1,15 (com 0,8, o close cortava os dois lados).
- **A câmera de diálogo** (`motor/dialogo.ts`): `dialogo({ [pessoa]: ator("boneco", ...), claude: ator("claude", ...) }, { cartao, cartaoBase })` monta tudo a partir das falas:
  - o close de quem fala, de frente e um pouco para o lado de quem escuta (o olhar fica perto da lente);
  - o plano médio e o plano dos dois juntos nas falas longas e a cada três trocas; o plano dos dois que passa do limite se divide e fecha em quem fala;
  - um corte a cada 2,5 a 3,5 s, 2 quadros antes de cada fala;
  - o desfoque forte no close, com o rosto enchendo a tela mesmo com cartão no alto (o cartão pode encostar no alto da cabeça);
  - a luz de cada plano (`luzEm`): no close, a principal quente bem de lado (`luz: "lado"`), com o outro lado do rosto na sombra, como o sol da referência; nos outros planos, de frente;
  - **a régua, em todo quadro:** os olhos de quem fala entre 700 e 1000 px; com cartão no alto, o alto dos olhos 40 px abaixo da base dele (o cartão pode cobrir o cabelo, os olhos nunca; os olhos do Claude têm 22 cm de altura, e a régua conta o olho inteiro); a boca acima da legenda, e a legenda acima de 1560 px. Quando as duas regras brigam (um cartão que desce demais: com o Claude em close, além de uns 860 px), o cartão vence e o `conferir.mjs` reprova os olhos fora da régua: diminua o cartão (o `base` dele menor faz o conteúdo encolher);
  - o empurrão tem limite: numa fala longa, o close chega no máximo 14% mais perto (o médio, 10%; o dos dois, 7%). Antes, numa fala de 14 s, o close empurrava até os olhos descerem a uns 1150 px, com a legenda em cima da boca;
  - a altura da legenda, que fica 75 px abaixo da boca de quem fala, projetada pela câmera (`LEGENDA_Y`);
  - `medir(f)`: o que a régua mede em cada quadro. Exporte `REGUA = D.medir` na cena: o `conferir.mjs` lê e reprova o trecho que sair dela.
  - **plano escolhido à mão:** a opção `planos` troca a escolha automática numa fala: `planos: { 7: [[0, "close"], [W(7, "palavra"), "conjunto"]] }`. Use quando a cena tem algo que só se vê num plano (um objeto que cai entre os dois) ou para cortar mais numa fala longa;

  - **o enquadramento vale o plano inteiro:** se o cartão entra ou sai no meio de um plano, a câmera muda de altura naquele quadro, e a imagem pula. Descubra o cartão de cada plano antes, com um `dialogo` sem cartão, e termine o cartão no corte (2 quadros antes da fala seguinte):
    ```ts
    const PLANOS0 = dialogo(ATORES, { comeco: "conjunto", fim: "close" });
    const cartaoDoPlano = (f: number) => { const p = PLANOS0.planoEm(f); return CARTOES.find((c) => Math.min(c.ate, p.ate) - Math.max(c.de, p.f) >= 6); };
    ```
    No `dialogo` de verdade, com as mesmas opções, `cartao` recebe `(f) => !!cartaoDoPlano(f)`, e `cartaoBase`, a base desse cartão;

  Com `somDoCorte`, cada corte ganha o seu whoosh baixo.
- **Os cartões** (`motor/Cartao.tsx`, exportados como `CARTOES` no `cena.tsx`): vidro escuro de 330 px para baixo, com o selinho do título e os tracinhos dos passos. Os conteúdos prontos são `Medidor`, `Pilha`, `Terminal`, `Grade`, `Arquivo`, `JanelaTerminal` e `JanelaNavegador`; o resto é JSX do projeto. Cada cartão entra na palavra que o nomeia e mostra ao pé da letra o que a fala diz, com `somDoCartao` (o deslocamento de ar e o estalo).
  - **O conteúdo entra junto com o título.** Cartão com o vidro vazio, esperando a palavra seguinte, parece quebrado (no ECC, o cartão ficou 1,2 s vazio). O primeiro elemento entra com o cartão; os outros, nas palavras deles. O `conferir.mjs` reprova o cartão ainda vazio 0,4 s depois de entrar.
  - **Nada passa da borda do vidro.** O `Cartao.tsx` mede o conteúdo a cada quadro e o encolhe até caber na largura e acima da base máxima (900 px). No ECC, a grade dos 328 pontos passava do vidro e cinco fileiras ficavam por cima do Claude. O `conferir.mjs` também reprova o conteúdo que fica fora do vidro.
  - **O vidro é quase opaco** (98,5%: com 94%, um letreiro claro atrás ainda se lia): sobre o terraço, com o cordão de lâmpadas atrás, o vidro meio transparente deixava os fios se lerem através dele. A entrada e a saída têm 3 quadros de opacidade, para nenhum quadro pegar o cartão meio apagado, como um fantasma.
  - **A base é medida, não chutada.** O `conferir.mjs` renderiza só os cartões, mede onde cada um termina e grava em `out/bases.json`; o próximo render desce os rostos por essa base, só o necessário. A `base` à mão (ou o padrão de 900) vale enquanto não houver medida. Rode o conferir antes do primeiro render e depois dele.
  - **Comando inteiro, nunca cortado:** a `JanelaTerminal` encolhe a fonte até a linha mais comprida caber inteira (de 32 a 20 px), contada já completa, para não mudar de tamanho enquanto digita. Abaixo de 20 px, a linha quebra.
  - **Símbolo desenhado:** ★, ✕, ✓ e emoji caem na fonte do sistema e saem diferentes em cada máquina. Use `Estrela`, `Xis` e `Certo` do `Cartao.tsx`. O `conferir.mjs` reprova o caractere no código da cena.
- **O cenário:** `terraco(kit)` (`motor/cenarios.ts`) é o terraço de um prédio à noite, com `LOOKS.noite`. Ele traz:
  - piso de cimento com rejunte e textura;
  - mureta, caixa d'água, antena, condensadoras, vasos e banco;
  - um cordão de lâmpadas quentes, com luz de verdade;
  - a cidade acesa embaixo e uma lua enorme.

  Para outro lugar, junte as partes (`pisoTextura`, `cidade`, `lua`, `cordaoDeLuzes`) e peças do kit, e mantenha a regra: fundo escuro, luz de cena e chão com textura, nunca o campo liso. Ponha a lua (ou o que brilha) atrás de quem aparece mais nos closes.
- **Contorno discreto:** `contorno: CONTORNO_DISCRETO` na cena (`Palco.tsx`) deixa o traço fino, de espessura quase constante e só na silhueta, sem as linhas de dobra por dentro do corpo. A referência quase não tem contorno: o volume vem da luz e do material. `contorno: false` tira o traço. À noite, use `vinheta: 0.12`, para a borda do quadro não virar uma faixa preta.
- **O boneco acabado:**
  - cantos arredondados em tudo;
  - moletom com barra e punhos de ribana, bolso canguru com costura, gola e cordão do capuz;
  - tênis com sola, biqueira e cadarço;
  - fone com arco, almofada, hastes e conchas com almofada redonda;
  - a pele e o tecido assados;
  - `sombraContato()` debaixo de quem está no chão.
- **Textura que não tremula de longe:** a textura fina (a trama do tecido, os riscos do Claude, os fios do cabelo) fica menor que um pixel no plano aberto e pisca em movimento, mesmo quando o quadro parado parece bom. A regra do kit:
  - todas as texturas com mipmap e anisotropia no máximo;
  - a trama larga e de pouco contraste (no Blender, `texturas.py`);
  - o relevo (normal map) perdendo força com a distância da câmera (`FADE` no `kit.ts`: o tecido de 2,6 a 5 m, o Claude de 3,2 a 6,5 m).

  De perto, a trama aparece; de longe, fica só a cor. Para conferir, use 10 a 15 quadros seguidos de um plano aberto, e não um quadro só: meça a diferença média entre eles na região da roupa.
  - À noite, o granulado do tratamento de cor fica fraco e parado entre os quadros (`granulado: { forca: 0.005, fixo: true }` na cena): o grão que muda a cada quadro, sobre muita área escura, também vira tremido.
- **O cabelo:** `cabelo: "padrao"` é o curto com acabamento: massas grandes e suaves (calota, nuca, laterais), uma franja de quatro mechas de tamanhos, alturas e ângulos diferentes, uma por cima da outra e penteadas para o lado, e a risca. O material é quase liso e fosco (aspereza 0,7, pouco reflexo): o volume vem do brilho largo e suave e de cada mecha ter a base mais escura e a ponta mais clara, e não de ranhuras (com relevo forte, o cabelo parecia plástico canelado; brilhante demais, parecia plástico). As outras opções (`curto`, `topete`, `longo`, `careca`) continuam.
- **Escrita em cima de peça sem piscar:** o desenho do `escrever` fica 3 mm à frente, com `polygonOffset`, e a câmera tem o plano de perto em 0,2 m (com 0,05 m, a profundidade não tinha precisão e o texto do peito piscava). A placa onde o bordado fica é invisível: sobra só o bordado.
- **Textura:** o kit põe sozinho uma textura sutil em cada material, pelo nome: poros na pele, trama no tecido, grão, riscos e as bordas um pouco gastas no plástico, veio na madeira e grão no concreto. É a maior diferença para o plástico liso no close. Para desligar: `carregarKit(nomes, { textura: false })`.
- **O cartão nunca tapa um rosto:**
  - o cartão começa em 330 px, fica a 150 px das laterais (os 120 px da direita são dos botões do Reels) e a base não passa de 900 px (o conteúdo encolhe até caber);
  - com cartão no alto, a régua do `dialogo` desce o rosto de quem fala até o alto dos olhos ficar 40 px abaixo da base medida. Pode cobrir o alto da cabeça e o cabelo, os olhos nunca;
  - o limite de baixo é a área segura: a legenda acima de 1560 px, e a boca acima da legenda;
  - `baseDoCartao(CARTOES)` vai no `cartaoBase` do `dialogo` (ele lê a base medida);
  - o `conferir.mjs` reprova o que sair da régua; para ver, `quadros.mjs --guias`;
  - o Claude cortado na borda do plano dos dois pode: dá imersão.
- **Susto do personagem:** arregale os olhos pelo grupo `claude_olhos`, depois do `animarClaudeFala`, que o refaz a cada quadro. Multiplicar o tamanho de uma peça que ninguém refaz (`claude_olhoE`) acumula, e o olho cresce até cobrir a tela; em quadro solto não aparece. E com o `pulo` na escala da peça, não passe também o `pouso`: o corpo achata duas vezes e o rosto some dentro dele.
- **No plano dos dois, a legenda não cobre quem escuta:** quando o mais alto fala, a legenda na altura da boca dele cai nos olhos do mais baixo. Desça com `LEGENDA_Y = (f) => ...` na cena (1500 px com cartão, 1340 sem). E gesto de mão aberta só no close: no plano dos dois, o braço entra no outro personagem.
- **Cartões legíveis no celular:** poucos elementos, grandes, com texto curto (36 px ou mais) e um número ou uma frase de resumo embaixo.
- **O fim:** o close de quem pede ("Salva esse vídeo") olhando para a lente e, quando o objeto do pedido cai (o marcador), a câmera abre e ele cai do lado de quem fala, sem cobrir ninguém.
- **Som:** sem música. Cada corte, cada cartão e cada contato tem som, na régua automática. Entre as falas, silêncio.

## Erros comuns

- **"palavra não encontrada na fala":** o `q("...")` usa uma palavra que não está em `src/gerado/palavras.json`, ou a n-ésima vez não existe.
- **"efeito sem preparar":** o id não existe no catálogo. Os scripts rodam o `preparar.mjs` sozinhos; para conferir à mão, rode `node scripts/preparar.mjs`.
- **Tela preta ou tudo sem acabamento:** o navegador não conseguiu usar a placa de vídeo. Rode de novo com `CURTA_GL=swangle` antes do comando: é mais lento, mas roda só no processador. Ainda não foi testado.
- **A pasta `.tmp` do projeto cresce:** é a montagem do Remotion, que os scripts apagam no fim. Se um render parar no meio, apague a pasta.

## Licença do Remotion

O Remotion é gratuito para pessoa física e para empresa de até 3 funcionários. **Empresa maior precisa comprar a licença do Remotion** (remotion.pro). O three.js, o Blender e os pacotes de acabamento são livres. O código de acabamento (contorno, desfoque, tratamento de cor e câmera) vem da skill cartoon-3d-short, sob a licença MIT (© 2026 Mr omi), e o aviso dela está em `.ferramenta/skill/referencias/curta3d/LICENCA-cartoon-3d-short.txt`.


**Resolvido (2026-11-25):** o filete tracejado no vão entre duas portas (Esc Esc, teste 2) agora é reprovado na origem. O `exportar` também acusa o **vão estreito**: duas partes com a frente alinhada (a menos de 5 mm), com 2 mm a 4 cm de espaço entre as faces que se olham, numa área de mais de 0,02 m². De frente, esse vão é uma fenda de 1 a 3 px, e o contorno dos dois lados pisca. Para passar: encostar as partes, afastar mais de 4 cm, ou fazer a frente numa parte só com o vão em `tinta_*`. Entre peças separadas da cena (uma bancada ao lado do fogão), vale o mesmo: encostadas ou a 15 cm ou mais, conferido na folha de closes. O kit ainda tem acusações a rever (a `estante`, a `estante_livros`, a `mesa_escritorio`, o `notebook` e a `pessoa`): elas aparecem se alguém refizer essas peças.


## Regras do teste "fila de mensagens" (2026-11-25, Vitório: "o vídeo inteiro ficou bem ruim")

- **Metáfora reconhecível num relance:** lugar e ação reais e conhecidos (pintor num balancim pintando um prédio), nunca um lugar que só o roteiro sabe o que é (o "ateliê" com um site pintado na parede). Teste: dá para dizer em 3 palavras o que a cena mostra. O conceito do Claude entra por cima da cena real.
- **Colisão conferida em cada quadro, inclusive o que o personagem segura:** cabo do rolo atravessando o corpo e seta entrando no botão. Terceira vez que a sobreposição volta: precisa de conferência automática (interseção entre as malhas ou caixas das peças por quadro), não só de regra.
- **Borda única e reta em painel e placa:** nada de contorno dobrado ou torto.
- **Nada aparece do nada:** balão, mensagem e objeto entram saindo de alguém ou de algum lugar visível.
- **Mão legível:** mão de desenho com dedos e indicador claros, ou sem mão.
- **Cada afirmação visual da fala tem o seu elemento na tela** (o "cinza = ainda não leu" sem nada cinza na tela).

## Regras do teste 2 da "fila de mensagens" (2026-11-25)

- **O que carrega a história aparece grande:** objeto pequeno de verdade (bilhete, mensagem) ganha close quando a fala fala dele, ou fica do tamanho de uma placa. Teste: o quadro reduzido ao tamanho de um celular ainda lê o objeto e o texto.
- **A câmera nunca entra numa peça:** a conferência de colisão inclui a câmera; quadro com uma cor só ocupando quase a tela inteira é reprovado.
- **Personagem parado não treme:** respiração e espera são lentas e pequenas; braço só se mexe com uma ação.
- **Mesmo acabamento entre personagens:** quem divide a tela com o protagonista tem o mesmo nível de detalhe, material e contorno.
- **Tempo de produção anotado por etapa** no `NOTAS.md` do projeto, para ver quando um vídeo sai do normal.
