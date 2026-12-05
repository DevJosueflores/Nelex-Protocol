# Nelex Protocol — Layer 2 (Arbitrum Orbit)

## Visão

Nelex Protocol é uma Layer 2 sobre Ethereum, com gás barato pago no token próprio NELEX. A ideia é simples: usar a segurança da Ethereum, rodar rápido e barato na Nelex, e deixar o token circular de carteira em carteira.

## Configuração planejada

| Item | Valor |
|---|---|
| Nome da rede | Nelex Protocol |
| Token de gás | NELEX |
| Símbolo | NELEX |
| Suprimento total | 7.000.000.000 NELEX |
| Base (L1) | Ethereum |
| Framework da L2 | Arbitrum Orbit |
| Tipo | Rollup otimista (Orbit chain) |
| Chain ID | a definir (não usar um ID já existente) |

## Componentes

- **Sequenciador:** ordena as transações da L2.
- **Ponte (bridge):** move ETH/NELEX entre Ethereum e Nelex.
- **Contrato do token:** `contracts/Nelex.sol` (ERC-20, 7 bilhões, fixo).
- **Explorador:** para ver transações, blocos e contratos na Nelex.
- **RPC:** endpoint público da Nelex para carteiras e apps.

## Roteiro

1. Token na rede de teste Sepolia.
2. L2 de teste com Arbitrum Orbit, NELEX como gas token.
3. Ponte de teste e explorador.
4. Auditoria do token e da ponte (usar o Chain Audit AI como triagem, e auditoria manual antes de valor real).
5. Pré-venda.
6. Rede principal.

## Pré-venda — o que decidir antes

- Preço por NELEX na pré-venda.
- Quantidade total à venda.
- Mínimo e máximo por carteira.
- Vesting / liberação gradual.
- Onde o dinheiro da pré-venda fica guardado e quem controla.

Nada disso está definido neste repositório. Não anuncie pré-venda até definir e documentar esses pontos.
