# Anilha

Diário de cargas para a academia. Cadastre a ficha do seu personal, registre as séries durante o treino e acompanhe a evolução.

- Funciona offline, instalável na tela inicial (PWA).
- Offline-first, sem custo: os dados ficam no aparelho (localStorage) e o treino nunca depende de internet.
- Sincronização opcional com a planilha Painel Constância (aba Ficha > Sincronização com a planilha): com login do Google no navegador, as séries registradas são enviadas para a aba Treinos Anilha, que alimenta o Painel de Saúde. É só ida (Anilha → planilha); ficha e histórico não voltam para o app.
- A sincronização usa apenas o Client ID público do projeto Google Cloud "Anilha Sync" (Google Identity Services). Nenhum segredo (client secret) é usado ou guardado no código, e o token de acesso fica só na sessão do navegador.
- Backup e restauração por arquivo (aba Ficha).
- Check-in semanal (aba Check-in): preencha os campos e baixe o relatório em .md ou .txt.

## Publicar (GitHub Pages)

1. Crie um repositório novo e envie estes arquivos na raiz.
2. Em Settings > Pages, escolha a branch `main` e a pasta `/ (root)`.
3. Abra o endereço no celular e use "Adicionar à tela inicial".

## Atualizar

Envie os arquivos novos ao repositório. O app atualiza sozinho na abertura seguinte (pode precisar abrir duas vezes).

## Estrutura

- `index.html`: telas, estilos e lógica
- `sw.js`: cache para uso offline
- `manifest.webmanifest` e `icon-*.png`: instalação no celular
