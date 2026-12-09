# Tibia 860 Android — projeto próprio

Projeto independente para criar um servidor Open Tibia baseado no protocolo clássico 8.60, priorizando o cliente Android.

## Estado atual
- Repositório próprio criado e estrutura inicial preparada.
- Base do servidor fixada em [otg-br/global860](https://github.com/otg-br/global860), revisão `36b227f295df9c098ac104317706196229152b40` (TFS 1.7, protocolo 8.60, licença declarada GPL-2.0).
- Inventário do pacote confirmado: mapa `forgotten.otbm`, arquivos de itens, scripts de criaturas, magias, NPCs e sistemas.
- Workflow `.github/workflows/package-server.yml` criado para baixar a revisão fixada, validar os arquivos essenciais e publicar o pacote completo do servidor como artefato do GitHub Actions.
- Cliente selecionado para avaliação: [OpenTibiaBR/otclient](https://github.com/opentibiabr/otclient) (MIT; contém projeto Android). A compatibilidade exata com o protocolo 8.60 ainda precisa ser validada.
- O pacote do servidor ainda não é um APK Android nem confirma que o servidor já foi compilado/iniciado com sucesso.

## Conteúdo do servidor
Consulte [docs/INVENTARIO-CONTEUDO.md](docs/INVENTARIO-CONTEUDO.md) para a lista de mapas, itens, criaturas, magias, NPCs e scripts encontrados e para as limitações dos assets gráficos do cliente.

## Objetivos
1. Integrar e validar o servidor Linux com Docker e banco de dados.
2. Adaptar e validar o cliente Android para protocolo 8.60.
3. Preparar os dados gráficos do cliente com assets legalmente reutilizáveis.
4. Automatizar verificações e builds com GitHub Actions.
5. Testar login, criação de personagem, entrada no mapa, movimento, combate e persistência.

## Estrutura
- `docs/`: arquitetura, instalação, licenças e inventário do conteúdo.
- `config/examples/`: exemplos de configuração sem senhas reais.
- `.github/workflows/`: automações de CI e empacotamento.
- `server/` e `client-android/`: integração de runtime ainda em andamento.

## Importante
O GitHub Actions pode compilar e validar o projeto, mas não hospeda um mundo MMORPG permanentemente. Para jogadores conectados será necessária uma VM/host Linux com portas e banco configurados. Não coloque senhas, chaves privadas ou dados pessoais neste repositório.

O código do servidor é licenciado separadamente dos assets gráficos. Não copiar nem redistribuir sprites, sons ou mapas proprietários do Tibia sem autorização/licença válida.

## Bases
- Servidor: https://github.com/otg-br/global860
- Cliente: https://github.com/opentibiabr/otclient
- Build Android: https://github.com/opentibiabr/otclient/blob/main/android/BUILDING.md
