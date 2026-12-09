# Conteúdo integrado — servidor Tibia 8.60

## Origem fixada
- Projeto: https://github.com/otg-br/global860
- Revisão: `36b227f295df9c098ac104317706196229152b40`
- Licença declarada pelo upstream: GPL-2.0 (consulte o arquivo LICENSE original).

## Conteúdo encontrado na revisão
- Mapa principal: `data/world/forgotten.otbm`
- Configuração de mapa/spawn: `data/world/forgotten-house.xml` e `data/world/forgotten-spawn.xml`
- Definições de itens: `data/items/items.otb` e `data/items/items.xml`
- Criaturas: 367 arquivos Lua em `data/scripts/monsters/`
- Magias: 140 arquivos em `data/scripts/spells/`
- NPCs: arquivos XML/Lua em `data/npc/`
- Scripts de ações, quests, eventos, talkactions e sistemas em `data/scripts/`
- Motor do servidor, configuração, banco de dados e Dockerfile no repositório upstream.

## Como obter o pacote completo
O workflow `.github/workflows/package-server.yml` baixa exatamente a revisão acima, verifica a presença dos arquivos essenciais e publica um ZIP como artefato da execução do GitHub Actions. O pacote mantém a estrutura original e inclui a licença upstream.

## Limites importantes
- Este conteúdo é a base do servidor, não um APK Android.
- O mapa OTBM e os dados de servidor não substituem os arquivos gráficos do cliente (sprites, outfits, efeitos, itens e sons). O repositório OTClient tem a estrutura Android, mas o pacote de dados do cliente precisa ser preparado e compatibilizado com o protocolo 8.60.
- Não copiar nem redistribuir sprites, mapas ou sons proprietários do Tibia sem autorização/licença válida.
- A presença dos arquivos não significa que o servidor já foi compilado, iniciado ou testado em rede. Isso será confirmado em uma etapa de CI/execução.
