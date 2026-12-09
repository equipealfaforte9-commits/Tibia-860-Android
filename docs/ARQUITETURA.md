# Arquitetura do projeto

## Servidor
Base candidata: `otg-br/global860`, declarada como TFS 1.7 / protocolo 8.60 e licenciada GPL-2.0. O próprio README informa que não é uma distribuição pronta para executar e que parte dos monstros e magias pode precisar de ajustes.

Repositório: https://github.com/otg-br/global860

## Cliente Android
Base candidata: `opentibiabr/otclient`, sob licença MIT. O repositório contém um projeto Android e documentação de compilação. A documentação requer ambiente Linux, Java 17, Android SDK/NDK, CMake e vcpkg. Isso pode ser automatizado em runner Linux do GitHub Actions, sujeito a ajustes e limites de tempo/recursos.

Repositório: https://github.com/opentibiabr/otclient
Build Android: https://github.com/opentibiabr/otclient/blob/main/android/BUILDING.md

## Fluxo de trabalho
1. Auditar arquivos e licenças da base de servidor.
2. Integrar o servidor sem incluir segredos.
3. Validar build Linux em CI.
4. Auditar e adaptar o cliente para protocolo 860.
5. Configurar build Android em CI.
6. Testar login, mapa, movimento, inventário, combate e reconexão em aparelho real.
7. Preparar hospedagem Linux persistente separada do GitHub.

## Limites conhecidos
- Não há APK validado ainda.
- Não há servidor público em execução ainda.
- GitHub Actions não é hospedagem persistente de MMORPG.
- O projeto Android do cliente tem dependências pesadas e precisa de validação real no CI.
- O protocolo 8.60 precisa de alinhamento entre cliente e servidor.
