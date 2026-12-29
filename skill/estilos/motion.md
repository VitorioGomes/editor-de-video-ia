# Estilo Motion

Vídeo feito só de animação, sem a pessoa em cena: só a voz, gravada por ela ou gerada por IA. Bom para quem não quer aparecer, para perfis sem rosto, para listas, para explicar ferramenta e para anúncio.

**A ideia: uma mesa de projeto.** O vídeo inteiro acontece numa folha só, de papel claro, com caneta e marca-texto. Cada parte do roteiro é uma estação da folha, e a câmera viaja de uma para a outra. No fim, ela abre e mostra a folha inteira, com tudo o que foi dito.

![Gancho com o número gigante e a moldura](imagens/motion-1.jpg) ![Números com barra e marca-texto](imagens/motion-2.jpg) ![A folha azul](imagens/motion-3.jpg) ![A folha inteira no pedido final](imagens/motion-4.jpg) ![A pasta que abre e o caminho até uma nota](imagens/motion-5.jpg) ![A varredura que acende e conta os pontos](imagens/motion-6.jpg) ![O dia escolhido e o horário que cai na semana](imagens/motion-7.jpg) ![O fichário que passa de uma pessoa para a outra e fica na mão](imagens/motion-8.jpg)

## A voz

- **Gravada pela pessoa:** o áudio do celular (o gravador de voz serve; m4a, mp3 ou wav), posto em `brutos/`. Ele passa pelo `transcrever` e pelo `cortar`, como um vídeo: saem as pausas, entra o tratamento de voz, e o vídeo de base é preto, com a duração exata da voz. O tempo de cada palavra é o da gravação.
- **Voz de IA (opcional):** ElevenLabs, com a conta e a chave da própria pessoa. O passo a passo inteiro (conta, plano, chave, escolher a voz, gerar, pronúncia e os erros comuns) está em [voz-de-ia.md](../referencias/voz-de-ia.md). Custa créditos da ElevenLabs: avise antes.

## Na tela

- **Uma folha, várias estações.** Cada estação é uma tela inteira (1080 x 1920) num lugar da folha. Arrume em cobra: o gancho e a parte 1 na primeira fileira, a 3 e a 2 na segunda, a 4 e a 5 na terceira. Assim a câmera sempre vai para a vizinha e, no fim, as duas colunas cabem na tela.
- **A câmera só anda nas trocas** (`viaja()`): afasta um pouco, gira de leve e chega. Com texto para ler, ela fica parada. Sem corte seco.
- **A estação já tem algo quando a câmera chega:** o número (`cabeca()`) e a primeira peça entram junto com a viagem. Folha vazia, mesmo por meio segundo, parece erro.
- **O primeiro quadro já tem a peça grande** (o número, a palavra ou o objeto do gancho), nunca a folha vazia.
- **Um desenho próprio para cada ideia.** É o que segura o vídeo: o código que encolhe, a divisória arrastada que revela o depois, as ligações que se desenham, a lista que se marca. Duas estações nunca têm a mesma cena com o texto trocado.
- **A mão trabalha na folha, na hora da fala:** o marca-texto corre atrás da palavra (`marca()`), a caneta risca, circula e liga (`risca()`), a moldura de seleção mostra o que está em jogo (`moldura()`). Vermelho só para erro.
- **Um caminho que se percorre:** quando a fala explica um passo a passo, uma rota ou uma decisão, desenhe o caminho e ponha alguém nele. `percorre()` leva um desenho por cima de um traço, deslizando ou aos passinhos; `ferrovia()` desenha um trilho pronto. Dá para contrastar os dois: quem segue um trilho que já estava lá e quem risca o próprio caminho enquanto anda. Cada parada pula quando ele chega.
- **Pastas, arquivos e busca:** quando a fala é sobre organizar, guardar ou achar alguma coisa, a pasta grande abre e solta as de dentro (`pastinha()`, `destampa()`), e as notas enchem um mural com a quantidade de verdade (`mural()`). Para mostrar a busca, um símbolo num disco (`mn-disco`) leva o traço até a pasta (`percorre()` com `centro: true`), as outras saem do foco (`esmaece()`), a certa ganha o marca-texto (`realca()`) e a nota sobe de dentro dela. O [mn-pastas.html](../referencias/animacoes/mn-pastas.html) mostra tudo junto. Pasta de verdade na tela só com o aval da pessoa, e nome de cliente e valor vão cobertos por uma tarja.
- **Um objeto só, do começo ao fim:** quando o vídeo é sobre uma coisa que muda de mão (o que se sabe, um processo, uma carteira de clientes), ela é a mesma em todas as cenas. O `fichario()` é uma pasta com as abas à mostra que mora no mundo, fora das estações: `junto()` leva ela com a câmera, `leva()` passa em arco de uma pessoa ou ferramenta para outra, `mostra()` sobe as abas uma por uma e `acende()` dá um clarão atrás. Ele só aparece quando a fala já falou dele. As abas levam nomes curtos, de verdade só com o aval da pessoa. O [mn-viaja.html](../referencias/animacoes/mn-viaja.html) mostra tudo junto.
- **Quem age na cena:** a `mn-peca` é uma ficha grossa com um símbolo ou uma letra e o nome embaixo. Ela pousa (`pousaPeca()`), pula quando recebe algo (`pulaPeca()`), balança quando não sabe (`negaPeca()`) e, quando o serviço acaba ou a pessoa falta, pisca como uma lâmpada, perde a cor e tomba (`apagaPeca()`).
- **"Não é isso, é aquilo":** a moldura de seleção larga uma coisa e agarra a outra (`mudaMoldura()`), na palavra que nomeia a segunda. Emoldurar a coisa negada e deixar lá diz o contrário para quem vê no mudo: apague ou tire a moldura dela no "não".
- **A mão que pega:** `maoPega()` entra pela direita e segura a borda do objeto. Para o fim, quando a fala diz que aquilo fica com a pessoa. Escolha uma altura em que os dedos não cubram o nome.
- **Comparar duas respostas:** as duas folhas ficam lado a lado, e a parte igual acende nas duas ao mesmo tempo, na mesma linha. Se a fala diz que as duas falam uma coisa, as duas têm que mostrar essa coisa.
- **Procurar e achar muita coisa:** `varredura()` gira um feixe em volta de um centro e acende um ponto por vez, e o número ao lado conta os que estão mesmo acesos. Use a quantidade de verdade, e pare o feixe quando a conta fecha: girando depois, parece que a busca não acabou. Serve para mapa, lista, estoque, arquivo.
- **Quem faz cada parte:** num quadro de colunas (`colunas()`), a ficha que o sistema move anda sozinha, e a que é da pessoa vai levada pelo cursor (`levada: true`). A `chave()` a caneta junta as colunas de cada um sob um nome. Cada item fica numa coluna só, e as fichas de baixo sobem quando uma sai.
- **Intervalo e agenda:** na `regua()`, os marcos pousam na hora de cada coisa e se espalham à vista quando o ritmo muda. O que ainda não aconteceu entra como agendado, e só ganha o visto depois: um "enviado" que muda de hora não faz sentido.
- **Não saber o que escrever:** `rascunha()` escreve, apaga e deixa o cursor piscando. Também troca uma palavra por outra (`novo`).
- **Montar por partes:** quando a fala enumera o que algo tem ("página, tabela e quadro"), o lugar de cada parte aparece antes, vazio e tracejado (`vaga()`), e a peça cai nele na palavra que a nomeia (`encaixa()`). Com "uma parte por vez", as vagas também aparecem uma por vez: três caixas vazias juntas dizem o contrário da fala.
- **Trocar uma coisa por outra:** a conta, em papel de recibo (`mn-recibo`), é riscada com o marca-texto (`rabisco()` com `risca()`) e vira de costas (`verso()`): atrás dela está o que ficou no lugar. Os mesmos cartões podem voltar no pedido final. Valor em conta, só o de verdade.
- **Marcar horário:** `mes()` desenha um mês com os dias da semana certos e marca o escolhido; `semana()` mostra o que já estava ocupado e solta o compromisso novo, que cai no lugar e cresce para ser lido. O cursor chega ao dia pelo `lugar()`. Entre os dois, `vira()` leva o dia até um cartão com o horário.
- **Muita coisa, e pouco uso:** `botoes()` enche uma grade, apaga em onda o que não se usa, acende o resto e deixa só ele em fila, grande. Ao lado, a conta que está mesmo na tela, com o nome do que se conta ("3 de 42 funções").
- **Botão que não é para clicar:** se a fala é "antes de renovar", o cursor chega perto, freia e recua, e o botão fica como estava. Parado em cima, ou com o botão cinza, parece que a pessoa clicou.
- **Botão que depende de uma ação:** se a fala diz que a pessoa confere antes, o botão fica apagado até a leitura terminar, e só então acende.
- **Pedido para a pessoa copiar:** ele se digita inteiro no começo da frase, é enviado, e só então o resultado acontece. O marca-texto acompanha a fala, a legenda sai nesse trecho e o texto completo fica uns 4 s na tela. Digitado no ritmo da voz, ele só termina quando a câmera já está saindo.
- **Contador de "mais de 900":** suba de 100 em 100 (`Math.round`), para não passar por um número errado.
- **Contraste de tamanho:** em cada estação, uma coisa manda (um número de 200 px, um objeto grande) e o resto fica pequeno em volta.
- **A folha azul:** no máximo uma estação por vídeo inverte as cores (papel na cor da caneta, traço branco), como uma planta. Dá um respiro no meio. Use `mn-azul` atrás da estação e a classe `clara` nela.
- **Tela, site ou janela só quando o assunto pede.** Não é obrigatório, e um vídeo pode não ter nenhuma. Quando há uma página de verdade que prova o que é dito, ela entra num cartão (`mn-cart` com `mn-barra`), aproxima até o trecho e o trecho é grifado (`mn-grifo`). Sem isso, a ideia vira desenho, número ou palavra.
- **Vídeo de verdade dentro da folha:** `clipe()` toca um vídeo num cartão, a 30 imagens por segundo, sozinho, lado a lado com outro ou em grade. Serve para prova e comparação. O trecho que toca mostra o que a fala diz naquele instante: se a fala diz "de vidro", o vidro já aparece. O `plano` deixa começar no meio, rebobinar e acelerar. Com aproximação por cima, gere a folha com mais pixels e não encolha abaixo de 1, senão aparece um pedaço do quadro vizinho na borda.
- **A legenda some na viagem da câmera** (`legendaViaja()`), senão ela passa por cima das peças.
- **Cartão com texto fica parado** depois de entrar: o que se mexe é o conteúdo.
- **Não repita a fala na tela:** a legenda já diz. O que se escreve na estação é nome, número ou rótulo.
- **Legenda do estilo** (`legenda()`): de duas a quatro palavras, em y 1330, cada uma subindo na fala, com o marca-texto na palavra-chave (umas 20 num vídeo de 50 s). O "não" desce junto com a palavra seguinte: sozinho no fim de um grupo, quem vê no mudo lê "funciona" onde a fala diz "não funciona". Para começar um grupo numa palavra certa, `quebras`.
- **Pedido final:** a câmera abre (`abre()`), a legenda sobe para o vão entre as fileiras e a caixa de comentário (`mn-coment`) recebe a palavra digitada e o clique.
- **O pedido fica até o último quadro:** `seguraPedido()` mantém "Comenta PALAVRA" parado e escreve o resto da frase menor, embaixo. Quem pausa no fim ainda lê o que fazer. Se a folha aberta disputar com o pedido, apague um pouco as estações (`opacity` .4) e deixe forte só a que importa, como o preço.
- **O fim responde ao gancho:** quando o vídeo abre com um problema na tela, a mesma peça volta corrigida antes do pedido final (o post com o produto errado volta com o certo).
- **Movimento com peso:** o que bate achata (`impacto()`), o que muda de lugar recua antes e vai em arco (`vai()`), as partes chegam depois do recipiente (`conjunto()`). A tabela de tempos está no [guia de animação](../referencias/animacoes.md).
- **Área segura de cada estação:** conteúdo entre y 230 e 1240 e entre x 90 e 990.

## Cores e letra

Do `marca.json`, em `cores`: `caneta` (azul), `marca_texto` (amarelo) e `folha` (o papel claro). A pessoa tem a cor da marca? Ela vira a `caneta`; confira se o branco lê bem em cima dela. A letra é a `projeto` (Host Grotesk), com a `mono` nas cotas e nos endereços.

**Ela já usava o Motion escuro e quer continuar nele?** O fundo (`mo-fundo.html`) e a base (`mo-base.css`) continuam nas referências: uma cena por frase, por cima desse fundo. Não ofereça: só se ela pedir.

## Som

Os sons são os da mesa: `writing-marker-tick` no marca-texto, `writing-pen-tick` e `writing-pen-draw` na caneta, `writing-scribble` no riscado, `foley-paper-slide` e `foley-card-slide` no papel, `whoosh-medium-soft` em cada viagem da câmera e `impact-light-soft` quando o número bate. Clique no cursor, contagem no número que sobe. Papel e cartão são baixos: dê uns 4 dB de `ganho` a mais quando a voz está em cima. Com voz de IA, `"efeitos": {"ganho": -11}`, e batida, estalo, clique e número com mais 3 dB a menos (com -6, eles ficam quase na altura da voz e incomodam). Um som por gesto: um X é um risco, não dois.

## Como montar

1. A voz: `voz .projetos/NOME/texto.txt --saida .projetos/NOME/corte` (IA) ou, com a gravação da pessoa, `transcrever brutos/AUDIO.m4a --saida .projetos/NOME/fala` e `cortar brutos/AUDIO.m4a .projetos/NOME/fala/palavras.json --saida .projetos/NOME/corte` (um áudio sem vídeo vira vídeo preto com a voz).
2. Um `palco.html` em `.projetos/NOME/`, **um bloco só, do início ao fim do vídeo**, com `"esconde_legenda": true` (a legenda é a do estilo), `"marcas"` com o início de todas as palavras e a lista de palavras na `"troca"`:

   ```json
   { "camadas": [ { "tipo": "bloco", "de": 0, "ate": 99, "arquivo": "palco.html", "x": 0, "y": 0, "largura": 1080, "altura": 1920,
     "esconde_legenda": true, "som": false, "marcas": [0.0, 0.37, 0.7], "troca": { "__PALAVRAS__": "[\"Três\", \"ideias\", \"novas.\"]" },
     "sons": [ { "em": 0.2, "id": "impact-medium-soft" } ] } ] }
   ```

   As marcas, a troca e os sons saem do `corte/palavras.json`: escreva um script pequeno ao lado do roteiro que gera o `roteiro.json`, com os sons presos ao índice da palavra.
3. No `<style>` do palco, `<!--#inclui mn-base.css-->`; no `<script>`, `<!--#inclui mo-base.js-->` e, depois, `<!--#inclui mn-base.js-->`. Dentro do `<div class="mn" id="$IDc">` vão o mundo (`$IDw`), com a folha e as estações, e, fora dele, a caixa de comentário, a legenda e o cursor. O [mn-exemplo.html](../referencias/animacoes/mn-exemplo.html) mostra tudo junto num vídeo de 10 s. **Ele não é molde:** as estações e os desenhos são novos em cada vídeo.
   Atenção ao `digita()`: ele parte o texto em um `span` por letra, e o marca-texto que estiver dentro some; com marca-texto no meio da frase, use `escreveTexto()`. Uma regra de CSS que pega todo `span` do cartão empilha as letras umas nas outras; dê uma classe ao texto.
4. `montar`, olhar os quadros (a chegada de cada estação, o meio e a abertura final), `renderizar`, `escutar`, `finalizar`. O aviso `canvas_overflow` é normal: a folha é maior que a tela de propósito.
