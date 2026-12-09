# Arquitetura do projeto

## Servidor principal

Base escolhida: [OpenTibiaBR Canary](https://github.com/opentibiabr/canary).

- Revisão fixada para builds reproduzíveis: `666a60f6fef803b043cbaf1c7b5fab219da9bfa9`.
- Licença verificada no arquivo upstream: GNU GPL versão 2.
- O projeto contém o motor do servidor e os datapacks `data-canary` e `data-otservbr-global`.
- A documentação upstream descreve o perfil `Cipsoft860Vanilla`, com protocolo clássico 8.60, login legado e porta de jogo 8.60 separada (7175 no quickstart Docker).

A presença do perfil 8.60 não torna automaticamente todo mapa, item ou asset moderno compatível com um cliente clássico. O mapa/datapack a usar será validado com o item mapper e o cliente antes de declarar o mundo jogável.

## Cliente Android

Base em avaliação: [opentibiabr/otclient](https://github.com/opentibiabr/otclient). O repositório contém um projeto Android e documentação de compilação. A compatibilidade exata com o perfil 8.60 do Canary, incluindo RSA, login, assets e item IDs, ainda precisa ser testada.

Build Android: https://github.com/opentibiabr/otclient/blob/main/android/BUILDING.md

## Fluxo de teste

1. Baixar a revisão fixa do Canary e validar protocolo, datapacks, mapas e licença.
2. Gerar um artefato reproduzível do código-fonte e relatório de inventário pelo GitHub Actions.
3. Validar build/execução do servidor em Linux e banco de dados.
4. Preparar uma hospedagem Linux persistente com portas corretas.
5. Adaptar/compilar o OTClient Android para o perfil 8.60.
6. Testar login, seleção de personagem, entrada no mapa, movimento, inventário e combate no aparelho real.

## Portas documentadas no quickstart Canary

- Login: TCP 7171.
- Jogo atual: TCP 7172.
- Status: TCP 7173.
- Mundo legado 11.00: TCP 7174.
- Mundo legado 8.60: TCP 7175.

O cliente deve iniciar pelo login 7171; o servidor informa a porta de jogo apropriada após o login.

## Limites conhecidos

- Ainda não há APK Android validado.
- Ainda não há servidor público persistente em execução.
- GitHub Actions serve para validar/compilar e entregar artefatos; não hospeda um MMORPG continuamente.
- Assets gráficos do cliente precisam ser fornecidos e licenciados separadamente.
