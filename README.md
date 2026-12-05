# Nelex Protocol — NELEX

![Nelex Protocol](assets/nelex-logo.jpg)

**Nelex Protocol** é uma Layer 2 sobre Ethereum, no modelo Arbitrum Orbit, com gás pago no próprio token **NELEX**.

- **Nome:** Nelex Protocol
- **Símbolo:** NELEX
- **Suprimento total:** 7.000.000.000 NELEX (7 bilhões, fixo, sem mint após o deploy)
- **Decimais:** 18
- **Padrão do token:** ERC-20 (OpenZeppelin)
- **Gás da L2:** pago em NELEX, não em ETH
- **Base:** Ethereum (L1), estrutura Arbitrum Orbit

## O que é

Uma segunda camada (Layer 2) parecida com a Arbitrum, mais barata em gás, usando a segurança da Ethereum. Os contratos rodam na Nelex, e a ponte leva os ativos entre a Ethereum e a Nelex.

## Estrutura

```
.
├── contracts/
│   └── Nelex.sol         # Token ERC-20 NELEX, 7 bilhões, fixo
├── l2/
│   └── orbit-config.md   # Configuração da Layer 2 (Arbitrum Orbit)
├── assets/
│   └── nelex-logo.jpg    # Logo oficial
├── deploy/            # Deploy na Sepolia (Hardhat, teste)
├── docs/
│   └── whitepaper.md     # Visão, tokenomics e roteiro
└── README.md
```

## Tokenomics (resumo)

| Destino | % | NELEX |
|---|---|---|
| Pré-venda | 30% | 2.100.000.000 |
| Liquidez | 20% | 1.400.000.000 |
| Comunidade / recompensas | 20% | 1.400.000.000 |
| Equipe / desenvolvimento | 15% | 1.050.000.000 |
| Reserva / tesouraria | 15% | 1.050.000.000 |
| **Total** | **100%** | **7.000.000.000** |

> Proposta inicial do dono, em 05/12/2026. Pode mudar antes do lançamento — não distribua tokens até travar essa tabela.

## Como funciona a Layer 2

1. O token NELEX é criado na Ethereum (L1) com o contrato `contracts/Nelex.sol`.
2. A Nelex L2 é configurada com Arbitrum Orbit, usando NELEX como gas token.
3. A ponte (bridge) conecta Ethereum ↔ Nelex.
4. Usuários pagam gás em NELEX na L2 e movimentam o token de carteira em carteira.
5. Pré-venda e distribuição só depois da rede de teste rodando e dos contratos auditados.

## Aviso importante

- Este projeto ainda **não está em rede principal**. Nada aqui é uma promessa de preço, lucro ou listagem em exchange.
- Não envie ETH, SOL ou qualquer valor para nenhum endereço dizendo ser da Nelex até o lançamento oficial ser anunciado pelo dono.
- Antes de colocar dinheiro real, os contratos da ponte e do token precisam de auditoria.

## Próximos passos

1. Definir tokenomics e Chain ID da L2. Chain ID proposto: **777001**. Tokenomics proposta: pré-venda 30%, liquidez 20%, comunidade 20%, equipe 15%, reserva 15%.
2. Deploy do token na rede de teste (Sepolia).
3. Subir a L2 de teste com Arbitrum Orbit.
4. Auditar token e ponte.
5. Pré-venda e lançamento.
