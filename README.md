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

## Protótipo jogável no navegador

Foi criado um protótipo web independente em `web-demo/index.html`, com mapa top-down original de demonstração, movimentação por teclado/toque, criaturas, ataque, vida, poções e inventário básico. Ele serve para testar rapidamente a sensação de jogo e os controles no navegador; **ainda não é o cliente OTClient Web e não se conecta ao servidor Canary**.

O workflow `Publicar protótipo web` prepara o site automaticamente. Para publicar pela primeira vez, habilite GitHub Pages em [Settings → Pages](https://github.com/equipealfaforte9-commits/Tibia-860-Android/settings/pages) e selecione **Source: GitHub Actions**. Depois, execute novamente o workflow em [Actions](https://github.com/equipealfaforte9-commits/Tibia-860-Android/actions/workflows/deploy-web-demo.yml). O endereço esperado é https://equipealfaforte9-commits.github.io/Tibia-860-Android/.
