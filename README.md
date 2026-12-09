# Tibia 860 Android — projeto próprio

Projeto independente para criar um servidor Open Tibia baseado no protocolo clássico 8.60, priorizando o cliente Android.

## Estado atual
- Repositório próprio criado e estrutura inicial preparada.
- Base de servidor selecionada para avaliação: [otg-br/global860](https://github.com/otg-br/global860) (TFS 1.7, protocolo 8.60, GPL-2.0).
- Cliente selecionado para avaliação: [OpenTibiaBR/otclient](https://github.com/opentibiabr/otclient) (MIT; contém projeto Android).
- Ainda não é um servidor executável nem um APK pronto. A integração e os testes de compatibilidade serão etapas seguintes.

## Objetivos
1. Manter o desenvolvimento e as configurações neste repositório.
2. Preparar o servidor Linux com Docker e banco MySQL.
3. Adaptar e validar o cliente Android para protocolo 8.60.
4. Usar GitHub Actions para automatizar verificações e, depois, builds.
5. Usar mapas, sprites, sons e outros assets somente quando a licença permitir sua reutilização.

## Estrutura
- `docs/`: arquitetura, instalação e auditoria de licenças.
- `config/examples/`: exemplos de configuração sem senhas reais.
- `.github/workflows/`: automações de CI.
- `server/`: integração do servidor será feita após auditoria da base.
- `client-android/`: integração do cliente será feita após auditoria da base.

## Importante
O GitHub Actions pode compilar e validar o projeto, mas não hospeda um mundo MMORPG permanentemente. Para jogadores conectados será necessária uma VM/host Linux com portas e banco configurados. Não coloque senhas, chaves privadas ou dados pessoais neste repositório.

## Bases consultadas
- Servidor: https://github.com/otg-br/global860
- Cliente: https://github.com/opentibiabr/otclient
- Documentação Android do cliente: https://github.com/opentibiabr/otclient/blob/main/android/BUILDING.md
