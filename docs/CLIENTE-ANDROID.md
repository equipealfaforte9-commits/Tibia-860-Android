# Cliente Android — plano de teste 8.60

## Base escolhida

- Projeto: https://github.com/opentibiabr/otclient
- Revisão fixada: `0ddb025a37749a23ac635169f8651d74ad289e68`
- Licença: MIT (preservar os avisos originais).
- Android: o upstream mantém projeto Gradle e workflow de build APK.
- ABI do primeiro APK: `arm64-v8a`, apropriada para aparelhos Android modernos de 64 bits.

A tabela de compatibilidade do README do OTClient lista **TFS 1.5 (8.0 / 8.60)** como compatível. Isso é uma boa base para o cliente 8.60, mas não prova por si só a compatibilidade completa com o perfil específico do Canary. Login, RSA, assets e item IDs ainda precisam ser testados juntos.

## Build automatizado

O workflow `.github/workflows/build-android-client.yml` chama o workflow Android oficial do OTClient na revisão fixada e publica o APK como artefato da execução do GitHub Actions.

Para baixar pelo celular:
1. Abra a aba Actions do repositório.
2. Entre em **Android — gerar APK de teste OTClient 8.60**.
3. Aguarde a execução ficar verde.
4. Na seção Artifacts, baixe o pacote `otclient-android-release-...`.

## O que esse APK comprova

Se o workflow concluir com sucesso, teremos um APK arm64 compilado a partir do OTClient. Isso ainda não significa que o cliente já esteja conectado ao nosso servidor ou que os mapas e gráficos do Tibia estejam prontos.

## O que falta antes do teste dentro do jogo

- Configurar endereço/IP do servidor e portas de login/jogo.
- Confirmar o handshake e a chave RSA usados pelo perfil Canary 8.60.
- Definir o pacote de assets e o item mapper adequado.
- Instalar o APK no aparelho e testar login, lista de personagens, entrada no mundo e movimento.

Não usar sprites, outfits, efeitos ou sons proprietários sem autorização/licença válida.
