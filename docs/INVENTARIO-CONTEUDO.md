# Inventário do servidor — Canary / protocolo 8.60

## Origem fixada

- Projeto: https://github.com/opentibiabr/canary
- Revisão: `666a60f6fef803b043cbaf1c7b5fab219da9bfa9`
- Licença do motor: GNU General Public License v2 (ver `LICENSE` no pacote).
- Perfil documentado: `Cipsoft860Vanilla`.

## Conteúdo encontrado no pacote Canary enviado

A auditoria do arquivo `canary-main.zip` encontrou:

- Datapack `data-canary`, com mapa próprio `canary.otbm`.
- Datapack `data-otservbr-global`, com dezenas de mapas OTBM.
- Milhares de definições de monstros, NPCs, magias e scripts no conjunto Global.
- Motor C++/Lua, esquema de banco de dados, configurações e ferramentas.
- Documentação multiprotocolo que descreve o caminho de protocolo clássico 8.60.

Os números exatos podem variar entre o ZIP enviado e a revisão upstream fixada no workflow. A execução do workflow gera um relatório atualizado com contagem de mapas e conteúdo.

## Seleção de mundo para 8.60

Não vamos assumir que o mapa global mais novo funciona integralmente com um cliente vanilla 8.60. A documentação Canary alerta que o perfil clássico usa layout de pacotes 8.60 e que o mundo pode exigir item mapper ou assets estendidos. Primeiro validaremos o datapack e os IDs de itens com o cliente escolhido.

## Cliente e gráficos

O pacote de servidor contém mapas OTBM e definições de conteúdo, mas isso não substitui os recursos gráficos do cliente: sprites, outfits, itens, efeitos e sons. O OTClient precisa receber um conjunto de assets compatível e legalmente utilizável.

## Como obter o pacote

O workflow `.github/workflows/package-server.yml` baixa a revisão fixa do Canary, valida o perfil 8.60, verifica os datapacks e mapas OTBM, e publica o código-fonte com a licença original como artefato do GitHub Actions.

## Limites

- O artefato não é um APK.
- O empacotamento não comprova que o servidor já iniciou ou aceitou login.
- O código do servidor não concede automaticamente direitos sobre assets proprietários do Tibia/CipSoft.
