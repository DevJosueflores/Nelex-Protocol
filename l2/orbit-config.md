# Configuração da Layer 2 — Nelex Protocol (Arbitrum Orbit)

> Documento de configuração, não é uma rede rodando. A rede só existe depois de subir sequenciador, ponte e RPC.

## Parâmetros

- **chainName:** Nelex Protocol
- **chainId:** A DEFINIR — escolher um Chain ID único, não usado por outra rede.
- **parentChain:** Ethereum (mainnet para produção; Sepolia para teste)
- **gasToken:** NELEX (`contracts/Nelex.sol`, ERC-20, 7.000.000.000)
- **framework:** Arbitrum Orbit
- **rollupType:** Optimistic rollup
- **sequencer:** a definir (operador inicial: dono do projeto)
- **batchPoster:** a definir
- **validator:** a definir

## Passos de implantação (resumo)

1. Deploy do token NELEX na L1 de teste.
2. Criar a Orbit chain com NELEX como gas token.
3. Subir sequenciador e batch poster.
4. Configurar a ponte L1 ↔ L2.
5. Subir explorador e RPC público.
6. Testar transferência, gás em NELEX e ponte.
7. Auditar e só então pensar em mainnet e pré-venda.
