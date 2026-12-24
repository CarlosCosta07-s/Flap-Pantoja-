# Flap Pantoja — O Topete Contra-Ataca

Uma aventura arcade de humor paraense. Pantoja sai de Ananindeua em direção a Belém para impedir o plano absurdo do Presidente Molusco e enfrentar Alex Punhetas, o Barão da Punhetas.

## Estado desta versão

Esta é uma versão web/PWA experimental baseada no HTML enviado para revisão. O jogo foi preparado para telas de computador, Android e iPhone. A mesma aplicação abre no navegador e pode ser instalada como atalho de tela inicial quando publicada em HTTPS.

Ainda não são pacotes nativos de loja: não há APK Android nem IPA iOS nesta entrega. Para instalação no celular, publique primeiro o conteúdo deste repositório com GitHub Pages ou outro host HTTPS.

## Como jogar

- **Computador:** `Espaço`, `W`, `↑` ou clique para bater asas em qualquer fase; `P` ou `Esc` pausa/retoma; `F` ou `Enter` dispara durante o chefe. `M` ativa/desativa o som.
- **Celular:** toque em qualquer lugar da tela para bater asas. O único botão de ação é **ATIRAR**, que aparece no chefe somente quando há munição; o botão **Ⅱ** pausa e retoma.
- Na primeira fase, toque perto dos alvos cor-de-rosa para dar tapas.
- Colete folhas de jambu para receber quatro cargas. O chefe exige disparos manuais; não existe disparo automático.
- No chefe, o Raio de Jambu é o único ataque do jogador. O botão **ATIRAR** só aparece quando há munição; sem cargas, ele desaparece e os toques continuam fazendo Pantoja bater asas. A movimentação permanece idêntica à do Flappy Bird: gravidade contínua e impulso para cima a cada toque. Pantoja usa as orelhas como hélices graças à bênção do Pastor Tupirani; não usa asas nem controla a direção horizontal. O medidor de jambu é apenas um indicador visual, não um botão.
- `X` ativa a Tremedeira de Jambu na fase de voo quando a barra estiver cheia.

## História e personagens

O Presidente Molusco quer confiscar o açaí e substituí-lo por mingau sem açúcar. O Pastor Tupirani abençoa Pantoja no início da aventura, concedendo o poder de voar com as orelhas. No Ver-o-Peso, o Barão da Punhetas revela sua identidade: Alex Punhetas, fiscal de franja e inimigo declarado dos pentes. Seus ataques incluem bolas e paredes de espuma, tufos de cabelo e um jato cartunesco de espuma branca, com aviso visual antes do disparo. A derrota termina com uma explosão exagerada e um efeito cômico de peido.

## Música e efeitos

A luta do chefe está preparada para carregar uma gravação local em `assets/audio/boss-theme.ogg`. A referência musical identificada é o corrido de capoeira **“Vieram Três Pra Bater No Negro”**; a frase que você indicou aparece no refrão e também é usada como título em algumas publicações. Há versões e gravações diferentes, por isso o arquivo de áudio não foi incluído. Coloque nessa pasta apenas uma gravação que você tenha autorização para distribuir. Sem o arquivo, o jogo toca uma trilha sintetizada original de reserva.

Os efeitos atuais são gerados pelo próprio jogo com Web Audio, incluindo o som cômico da explosão final. Não foram incorporados arquivos de som aleatórios sem licença.

## Instalação PWA

### Android

Abra a URL HTTPS no Chrome e use **Instalar app** ou **Adicionar à tela inicial** no menu do navegador.

### iPhone

Abra a URL HTTPS no Safari, toque em **Compartilhar** e escolha **Adicionar à Tela de Início**.

### Web/PC

Abra `index.html` em um navegador moderno para testar localmente. Para instalar como PWA e usar o cache offline, sirva o projeto por HTTPS ou por `localhost`.

## Arquivos

- `index.html` — jogo e lógica principal.
- `manifest.webmanifest` — metadados de instalação PWA.
- `sw.js` — cache offline básico.
- `icon.svg` e `app-icon.png` — ícones.
- `assets/audio/README.md` — instruções para adicionar a faixa autorizada do chefe.

## Observações

- A interface usa fontes locais de sistema (Georgia e Trebuchet MS), sem depender de baixar fontes externas.
- Esta entrega é um protótipo; desempenho, acessibilidade e comportamento em diferentes modelos de celular ainda precisam de testes em aparelhos reais.
