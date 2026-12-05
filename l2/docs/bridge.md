# Ponte — Ethereum ↔ Nelex

A ponte move ativos entre a L1 (Ethereum/Sepolia) e a L2 (Nelex).

- **Depósito (L1 → L2):** o usuário trava NELEX/ETH na ponte da L1 e recebe o equivalente na Nelex.
- **Saque (L2 → L1):** o usuário queima na Nelex e, após o período de desafio do rollup otimista, saca na L1.
- **Gas token:** na Nelex, o gás é pago em NELEX.

> A ponte é o ponto mais sensível da rede. Antes de mainnet, ela precisa de auditoria manual. Não coloque valor real na ponte de teste.
