# Tibia 860 Android — projeto próprio

Projeto independente para testar um servidor Open Tibia com protocolo clássico 8.60 e preparar um cliente Android.

## Base principal escolhida

- **Servidor:** [OpenTibiaBR Canary](https://github.com/opentibiabr/canary)
- **Revisão fixada:** `666a60f6fef803b043cbaf1c7b5fab219da9bfa9`
- **Licença do servidor:** GNU GPL v2 (arquivo LICENSE do upstream incluído no pacote).
- **Conteúdo:** datapacks `data-otservbr-global` e `data-canary`; a compatibilidade de cada mundo está sendo validada.
- **Cliente:** [OpenTibiaBR OTClient](https://github.com/opentibiabr/otclient), compilação Android arm64.

Canary documenta o perfil `Cipsoft860Vanilla` e uma porta de jogo legada 8.60 separada. Isso comprova que existe um caminho de protocolo implementado/documentado, mas não garante que qualquer pacote gráfico ou datapack moderno seja compatível com um cliente clássico sem adaptação.

## Testes automatizados

Abra a aba [Actions](https://github.com/equipealfaforte9-commits/Tibia-860-Android/actions) pelo celular.

1. **Canary 8.60 — validar e empacotar servidor:** valida licença, protocolo, datapacks e mapas OTBM; publica o pacote do código-fonte.
2. **Canary 8.60 — compilar e testar servidor Linux:** compila o executável Linux e executa os smoke tests upstream com banco de dados para os datapacks Canary e Global. O workflow local foi ajustado para fazer checkout da revisão diretamente de `opentibiabr/canary`, evitando buscar o SHA no repositório deste projeto.
3. **Android — gerar APK de teste OTClient 8.60:** compila o cliente Android arm64 a partir do Dockerfile oficial do OTClient e publica o APK, se a compilação concluir.

O pacote do código-fonte do servidor foi gerado. A compilação Linux corrigida já passou pelo checkout do repositório oficial e pela preparação das ferramentas; ainda precisa concluir compilação e testes. A compilação Android ainda não publicou APK. Não considerar o servidor ou o cliente prontos para jogar até que os artefatos e a conexão sejam verificados.

## Próximas metas

1. Concluir a compilação e os smoke tests do servidor.
2. Concluir a compilação do APK Android.
3. Escolher o datapack/mapa compatível com 8.60 e validar assets/item IDs.
4. Preparar hospedagem Linux persistente e configurar endereço/portas.
5. Testar login, personagem, mapa, movimento e combate no celular.

## Licenças e conteúdo gráfico

O código do Canary é GPL v2; cumprir os termos da licença ao distribuir modificações. A licença do motor não concede direitos sobre sprites, sons ou outros assets proprietários do Tibia/CipSoft. Usaremos apenas conteúdo cuja origem e licença permitam o uso.

## Repositórios de referência

- Servidor: https://github.com/opentibiabr/canary
- Cliente: https://github.com/opentibiabr/otclient

## Cliente real no navegador — integração em andamento

O protótipo HTML anterior não era um cliente Tibia e não se conectava ao servidor; ele não deve ser usado como teste do jogo. A rota correta é compilar um cliente WebAssembly compatível com 8.60 (AstraClient Web/OTClient) e conectá-lo ao Canary por duas pontes WebSocket binárias.

### Dados do servidor já aproveitados

O pacote `canary-main.zip` forneceu o código do Canary, datapacks, mapas OTBM, definições de itens, monstros, NPCs, magias e scripts. Os mapas e os dados de gameplay ficam no servidor; o cliente precisa também de arquivos gráficos 8.60 compatíveis (`Tibia.dat`, `Tibia.spr` e `Tibia.otfi`) para desenhar o mundo. Esses três arquivos não estavam no ZIP do servidor e não serão substituídos por emojis ou tiles genéricos.

### Ponte WebSocket

A pasta `web-gateway/` contém uma ponte binária para o navegador:
- `/login` encaminha WebSocket para TCP do Canary na porta 7171.
- `/game` encaminha WebSocket para TCP legado 8.60 do Canary na porta 7175.
- `/healthz` verifica se a ponte está ativa.
- Define os cabeçalhos COOP/COEP necessários ao cliente WebAssembly.

Variáveis: `PORT`, `CANARY_HOST`, `CANARY_LOGIN_PORT`, `CANARY_GAME_PORT` e `ALLOWED_ORIGINS`. A ponte não inicia o Canary nem substitui a hospedagem persistente do servidor.

### Estado real

- Servidor Linux Canary: compilação concluída e smoke tests dos datapacks executados.
- Cliente Android: compilação ainda não confirmada.
- Cliente navegador: cliente WebAssembly real escolhido; ainda precisa ser compilado e receber os assets 8.60.
- Servidor online: ainda não há hospedagem persistente nem endereço público configurado.
- Integração ponta a ponta: ainda não validada (login, lista de personagens, entrada no mundo, mapa e movimento).

Não considerar o jogo pronto até esses testes passarem. GitHub Pages sozinho não executa o Canary nem aceita conexões TCP de jogo.
