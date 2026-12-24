# Flap Pantoja

Um jogo arcade paraense ambientado entre Ananindeua e Belém. A identidade visual do jogo é fixa: personagens, chefes, cenários, traço, paleta e enquadramento devem ser preservados nas próximas atualizações. Novas funcionalidades devem ser acrescentadas sem redesenhar a arte existente.

## Como jogar

- **Voar:** toque/clique em qualquer lugar fora dos controles, ou use `Espaço`.
- **Tapa:** encoste nos alvos cor-de-rosa; a área de acerto é intencionalmente generosa.
- **ATIRAR:** use o botão na tela ou `F` / `Enter`. Cada disparo gasta uma unidade de munição.
- **Tremedeira de Jambu:** `X` quando a barra de jambu estiver cheia.
- **Som:** toque no indicador no canto superior direito.
- **Pausar / retomar:** botão `Ⅱ` no canto superior do jogo, ou `P` / `Esc` no teclado.

A movimentação principal continua no estilo Flappy Bird: o toque dá impulso para cima e a gravidade puxa Pantoja para baixo. A bênção do Pastor Júnior Trovão permite que ele voe batendo as orelhas.

## Gerenciamento de munição

Na fase de percurso, cinco caixas aparecem em momentos diferentes. Cada caixa recuperada acrescenta até três unidades, respeitando o limite de doze. A munição não é reposta automaticamente durante o percurso: é preciso escolher quando disparar e quando guardar recursos.

Na luta contra o chefe, caixas de munição voltam a aparecer periodicamente sem limite total de reposições. Isso mantém a luta jogável sem remover a necessidade de administrar os disparos.

## Música

A trilha das fases e a vinheta de transição são instrumentais originais, sintetizadas com Web Audio. O jogo não depende de arquivos externos de música.

## Web e celular (PWA)

O mesmo projeto funciona em navegadores modernos de computador e celular. O `manifest.webmanifest` descreve a instalação e o `sw.js` mantém a página, os seis módulos de jogo e os ícones em cache depois da primeira visita bem-sucedida.

- **Android:** abra o site publicado em HTTPS no Chrome e use **Instalar app** ou **Adicionar à tela inicial**.
- **iPhone:** abra o site em HTTPS no Safari, toque em **Compartilhar** e escolha **Adicionar à Tela de Início**.
- **PC:** abra o site em um navegador moderno. O controle principal também funciona com teclado e mouse.

A instalação como PWA não cria, por si só, pacotes nativos de loja: APK e IPA são entregas separadas. O service worker exige HTTPS (ou `localhost`) e não funciona ao abrir o HTML diretamente como `file://`.

## Publicação web

O repositório está preparado para hospedagem estática. Para gerar o endereço público com GitHub Pages, habilite Pages em **Settings → Pages**, selecionando a branch `main` e a pasta `/ (root)`. O site será publicado na URL do projeto quando o GitHub concluir a publicação.

## Arquivos

- `index.html` — entrada responsiva e links dos módulos.
- `game-1.js` a `game-6.js` — lógica, controles, personagens, cenários e renderização do jogo. Os arquivos são carregados em ordem.
- `manifest.webmanifest` — metadados da instalação PWA.
- `sw.js` — cache offline e atualização da versão em cache.
- `icon.svg` e `app-icon.png` — ícones do aplicativo.

**Regra de arte:** não redesenhar nem alterar a identidade visual. A referência visual base é o HTML fornecido pelo criador; futuras mudanças devem preservar o desenho e acrescentar apenas mecânicas ou compatibilidade.
