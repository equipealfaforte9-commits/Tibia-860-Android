# Tibia 860 Android — projeto próprio

Projeto independente para testar um servidor Open Tibia com protocolo clássico 8.60 e preparar um cliente Android.

## Base principal escolhida

- **Servidor:** [OpenTibiaBR Canary](https://github.com/opentibiabr/canary)
- **Revisão fixada:** `666a60f6fef803b043cbaf1c7b5fab219da9bfa9`
- **Licença do servidor:** GNU GPL v2 (arquivo LICENSE do upstream incluído no pacote).
- **Conteúdo:** datapacks `data-otservbr-global` e `data-canary`; a seleção do mundo e a compatibilidade de cada mapa serão validadas antes do teste.
- **Cliente em avaliação:** [OpenTibiaBR OTClient](https://github.com/opentibiabr/otclient), com projeto Android. A compatibilidade exata ainda precisa ser comprovada.

Canary documenta o perfil `Cipsoft860Vanilla` e uma porta de jogo legada 8.60 separada. Isso comprova que existe um caminho de protocolo implementado/documentado, mas não garante que qualquer pacote gráfico ou datapack moderno seja compatível com um cliente clássico sem adaptação.

## Primeiro teste automatizado

Além do pacote do servidor, o workflow **Android — gerar APK de teste OTClient 8.60** compila uma versão arm64 do cliente OTClient. Ele foi fixado em uma revisão que lista compatibilidade com TFS 1.5 (8.0 / 8.60). Esse APK é um cliente-base de teste; ainda precisará receber assets gráficos compatíveis e a configuração de conexão do nosso servidor.


1. Abra a aba **Actions** deste repositório.
2. Execute **Canary 8.60 — validar e empacotar servidor**.
3. Quando terminar, abra a execução e baixe o artefato `canary-860-server-source`.
4. Confira o relatório de validação e os mapas incluídos.

O workflow baixa a revisão exata do Canary, verifica o perfil 8.60, os datapacks e os mapas OTBM e publica o código-fonte como artefato. Ele **não** significa que um servidor público já esteja hospedado ou que o APK Android esteja pronto.

## Próximas metas

1. Validar o pacote e escolher um mapa/datapack que funcione com o perfil 8.60.
2. Subir o servidor e banco em um host Linux persistente.
3. Adaptar/compilar o OTClient para Android e protocolo 8.60.
4. Testar login, criação de personagem, entrada no mapa, movimento e combate no celular.

## Licenças e conteúdo gráfico

O código do Canary é GPL v2; cumprir os termos da licença ao distribuir modificações. A licença do motor não concede direitos sobre sprites, sons ou outros assets proprietários do Tibia/CipSoft. Usaremos apenas conteúdo cuja origem e licença permitam o uso.

## Repositórios de referência

- Servidor: https://github.com/opentibiabr/canary
- Cliente: https://github.com/opentibiabr/otclient
- Build Android do cliente: https://github.com/opentibiabr/otclient/blob/main/android/BUILDING.md
