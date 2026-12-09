# Apresentador da defesa do TCC

Slides e prompter em janelas separadas que andam juntas: avançar numa janela avança a outra.

Defesa: *Estudo comparativo de modelos para previsão horária de PM2,5*, Ciência da Computação, UFJF.

## Como abrir (rápido)

**No Windows:** abra a pasta do repositório e dê **duplo clique em `abrir.bat`** (ou direto no `index.html`). Abre no navegador; não precisa instalar nada, nem servidor, nem internet.

**Sem a pasta:** abra https://danielportes.github.io/apresentador-defesa-tcc/

Prefira Chrome ou Edge. Se o Windows perguntar com qual programa abrir o `index.html`, escolha o Chrome.

Para atualizar a pasta depois de mudanças: `git pull` dentro dela.

## Como usar

1. Na página do prompter, clique em **ou abrir numa guia (para o Meet)**, logo abaixo do botão laranja. Os slides abrem numa guia nova.
2. Arraste essa guia para fora, formando uma janela própria, e deixe-a ao lado do prompter (ou no outro monitor). O aviso no pé da lateral fica verde: **Slides conectados**.
3. No Google Meet, em **Apresentar → Uma guia**, escolha a guia **Slides da defesa**. Assim a banca vê **só o slide**: sem barra de endereço, sem abas e sem nome de pasta.
4. Avance pela janela dos slides (setas, Page Down/Up, espaço ou passador). O prompter acompanha sozinho.

O botão laranja **Abrir janela dos slides** abre uma janela pequena (pop-up). Ela também sincroniza, mas se for compartilhada em **Apresentar → Uma janela**, o Meet mostra a barra de endereço com o caminho do arquivo. Nesse caso, aperte **F** nos slides (tela cheia) ou use o link online, que mostra só `danielportes.github.io`.

## Teclas

| Onde | Tecla | Ação |
|---|---|---|
| As duas janelas | → ↓ Page Down Espaço | próximo slide |
| As duas janelas | ← ↑ Page Up | slide anterior |
| As duas janelas | Home | primeiro slide |
| Slides | F | tela cheia |
| Prompter | duplo clique num trecho | vai para esse slide |
| Prompter | A | modo âncoras (destaca só o negrito) |
| Prompter | L | recolhe a lateral |
| Prompter | + / − | tamanho da letra |
| Prompter | T | inicia ou pausa o cronômetro |

Rolar o texto do prompter não troca o slide da banca.

## Cronômetro

Fica na lateral do prompter (e no canto superior esquerdo quando a lateral está recolhida). **Iniciar/Pausar** ou tecla **T**; **Zerar** pede um segundo clique em até 3 segundos, para não zerar por engano. Ele continua contando mesmo se a página for recarregada. Abaixo do tempo aparece o intervalo previsto para o slide atual e o total previsto (≈ 27 minutos); o tempo fica laranja quando passa do fim previsto do slide atual.

## Arquivos

- `index.html`: prompter, com o roteiro de fala de cada slide.
- `slides.html`: os 23 slides (20 da apresentação e 3 de reserva).
- `sync.js`: sincronia entre as duas janelas.
- `deck.css`, `img/`, `thumbs/`, `fonts/`: estilo, figuras, miniaturas e fontes (Space Grotesk, Inter e Atkinson Hyperlegible, sob a SIL Open Font License).
