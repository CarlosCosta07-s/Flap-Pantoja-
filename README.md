# Flap Pantoja — O Topete Contra-Ataca

Uma aventura arcade de humor paraense. Pantoja sai de Ananindeua em direção a Belém para impedir o plano absurdo do Presidente Molusco e enfrentar Alex Punhetas, o Barão da Punhetas.

## Estado desta versão

O jogo mantém uma única implementação HTML5/Canvas, com a mesma lógica de voo em todos os dispositivos. O repositório agora também contém um projeto Android nativo simples, que abre o jogo em uma WebView, e um fluxo de publicação web/PWA e compilação do APK de teste.

## Como jogar

- **Computador:** `Espaço`, `W`, `↑` ou clique para bater as orelhas em qualquer fase; `P` ou `Esc` pausa/retoma; `F` ou `Enter` dispara durante o chefe. `M` ativa/desativa o som.
- **Celular:** toque em qualquer lugar da tela para bater as orelhas. O único botão de ação é **ATIRAR**, que aparece no chefe somente quando há munição; o botão **Ⅱ** pausa e retoma.
- Na primeira fase, toque perto dos alvos cor-de-rosa para dar tapas.
- Colete folhas de jambu para receber quatro cargas. O chefe exige disparos manuais; não existe disparo automático.
- No chefe, o Raio de Jambu é o único ataque do jogador. O botão **ATIRAR** só aparece quando há munição; sem cargas, ele desaparece e os toques continuam fazendo Pantoja bater as orelhas. A movimentação permanece idêntica à do Flappy Bird: gravidade contínua e impulso para cima a cada toque. Pantoja usa as orelhas como hélices graças à bênção do Pastor Tupirani; não usa asas nem controla a direção horizontal. O medidor de jambu é apenas um indicador visual, não um botão.
- `X` ativa a Tremedeira de Jambu na fase de voo quando a barra estiver cheia.

## História e personagens

O Presidente Molusco quer confiscar o açaí e substituí-lo por mingau sem açúcar. O Pastor Tupirani abençoa Pantoja no início da aventura, concedendo o poder de voar com as orelhas. No Ver-o-Peso, o Barão da Punhetas revela sua identidade: Alex Punhetas, fiscal de franja e inimigo declarado dos pentes. Seus ataques incluem bolas e paredes de espuma, tufos de cabelo e um jato cartunesco de espuma branca, com aviso visual antes do disparo. A derrota termina com uma explosão exagerada e um efeito cômico de peido.

## Testar no Android

O projeto Android está em `app/`. O fluxo **Test builds and publish web** compila um APK de depuração a cada push na branch `main` e publica o arquivo como artefato da execução do GitHub Actions. Para baixar, abra a aba **Actions**, selecione a execução mais recente concluída e baixe o artefato `Flap-Pantoja-Android-debug`.

O APK de depuração é destinado a testes e não é uma versão assinada para a Play Store.

## Testar no iPhone

A versão atual para iPhone é o PWA, não um IPA nativo. Abra a versão web no Safari, toque em **Compartilhar** e escolha **Adicionar à Tela de Início**. Ela abre em uma janela própria, como um aplicativo. Um IPA distribuível exige assinatura e perfil de provisionamento da Apple, que não estão configurados neste projeto.

## Web/PC

O fluxo do GitHub Actions publica a pasta do jogo no GitHub Pages. Depois da primeira execução bem-sucedida de publicação, o endereço esperado é:

`https://carloscosta07-s.github.io/Flap-Pantoja-/`

Para testar localmente, abra `index.html` em um navegador moderno. Para instalar o PWA e usar o cache offline, sirva o projeto por HTTPS ou por `localhost`.

## Música e efeitos

A luta do chefe está preparada para carregar uma gravação local em `assets/audio/boss-theme.ogg`. A referência musical identificada é o corrido de capoeira **“Vieram Três Pra Bater No Negro”**; a frase que você indicou aparece no refrão e também é usada como título em algumas publicações. Há versões e gravações diferentes, por isso o arquivo de áudio não foi incluído. Coloque nessa pasta apenas uma gravação que você tenha autorização para distribuir. Sem o arquivo, o jogo toca uma trilha sintetizada original de reserva.

Os efeitos atuais são gerados pelo próprio jogo com Web Audio, incluindo o som cômico da explosão final. Não foram incorporados arquivos de som aleatórios sem licença.

## Arquivos principais

- `index.html` — jogo e lógica principal.
- `manifest.webmanifest` — metadados de instalação PWA.
- `sw.js` — cache offline básico da versão web.
- `icon.svg` e `app-icon.png` — ícones.
- `app/` — projeto Android WebView.
- `.github/workflows/test-builds.yml` — compilação Android e publicação web.

## Observações

- A interface usa fontes locais de sistema (Georgia e Trebuchet MS), sem depender de baixar fontes externas.
- O APK e a publicação web dependem de uma execução bem-sucedida do GitHub Actions. Se a execução não aparecer na aba **Actions**, confira se o GitHub Actions está habilitado nas configurações do repositório.
- Esta entrega ainda precisa de testes em aparelhos reais, especialmente controles, proporção da tela e comportamento de áudio.
