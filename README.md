# Anilha

Diário de cargas para a academia. Cadastre a ficha do seu personal, registre as séries durante o treino e acompanhe a evolução.

- Funciona offline, instalável na tela inicial (PWA).
- Offline-first, sem custo: os dados ficam no aparelho (localStorage) e o treino nunca depende de internet.
- Sessão de treino guiada (aba Treinar): escolha o treino e toque em "Iniciar treino". Só o exercício atual fica aberto, com carga e repetições pré-preenchidas da última vez; ao concluir as séries planejadas ele vai para a lista de concluídos (com desfazer) e o próximo abre sozinho. Dá para adicionar série extra, pular exercício e retomar a sessão depois de fechar o app. As séries só viram registro definitivo ao finalizar o treino, que mostra o resumo (exercícios, séries e volume). O registro rápido antigo continua acessível na mesma aba, de forma discreta.
- Registro do dia (aba Registro): peso, alimentação, dores, cólica/Buscopan, energia, humor, doença e observação — tudo opcional, um registro por data, editável. Alimentação, dores, Buscopan, energia e humor são deslizantes que nascem desligados (— = não preencher): deslizar marca o valor e o botão limpar volta para —. Mostra o resumo da semana (peso médio dos últimos 7 dias, treinos da semana de segunda a domingo, alimentação e dor médias).
- Conexão visível ao abrir: o card de conexão no topo da aba Treinar mostra o status e sincroniza com um toque. Com o login do Google válido, a sincronização é automática ao abrir o app e ao finalizar o treino, quando há algo pendente.
- Sincronização opcional com a planilha Painel Constância: as séries vão para a aba Treinos Anilha e os registros do dia para a aba Registros diários (um dia por linha, atualizado no lugar quando editado), alimentando o Painel de Saúde. É só ida (Anilha → planilha); ficha e histórico não voltam para o app. Sem internet ou sem login, tudo fica na fila do aparelho.
- A sincronização usa apenas o Client ID público do projeto Google Cloud "Anilha Sync" (Google Identity Services). Nenhum segredo (client secret) é usado ou guardado no código, e o token de acesso fica só na sessão do navegador.
- Carga em kg ou em placas: aparelhos de bloco sem marcação de peso são registrados pelo número da placa (pino contando de cima). A unidade é por exercício, editável na aba Ficha (Editar > Unidade da carga); sessão, registro rápido, histórico e evolução mostram "placa 7" separado de kg, o volume do resumo soma só kg e a planilha recebe a coluna Unidade. Na ficha da Luxe, Supino reto articulado, Pulley, Pulley inverso, Pulley na corda, Puxada supinada, Remada baixa polia e Crucifixo inverso já nascem em placas; a Puxada frente é em kg.
- Ficha da Luxe de 21/12/2026 embutida: na abertura ela vira a ficha ativa (A/B/C, pares conjugados marcados como bi-set na ficha e na sessão), preservando a ficha anterior na lista, o histórico de cargas, os registros do dia e a sessão em andamento. Se a ficha ativa tiver sido editada, nada é trocado sozinho: aparece um banner com o botão "Aplicar ficha nova da Luxe".
- O Treino A de 21/12/2026, registrado direto na planilha a partir do relato no chat, é semeado no histórico do aparelho uma única vez, com os mesmos IDs da planilha e marcado como sincronizado: aparece no histórico/evolução e alimenta o pré-preenchimento sem duplicar na sincronização.
- Backup e restauração por arquivo (aba Ficha), incluindo ficha, histórico, registros do dia e sessão em andamento. Backups antigos, sem esses campos, importam normalmente.

## Publicar (GitHub Pages)

1. Crie um repositório novo e envie estes arquivos na raiz.
2. Em Settings > Pages, escolha a branch `main` e a pasta `/ (root)`.
3. Abra o endereço no celular e use "Adicionar à tela inicial".

## Atualizar

Envie os arquivos novos ao repositório. O app busca a versão nova a cada abertura (rede primeiro, cache só offline) e recarrega sozinho quando ela assume; a versão rodando aparece no rodapé da aba Ficha (ex.: "Anilha v14").

## Estrutura

- `index.html`: telas, estilos e lógica
- `sw.js`: cache para uso offline
- `manifest.webmanifest` e `icon-*.png`: instalação no celular
