# Nelex Protocol — Layer 2 de teste

Layer 2 sobre Ethereum, framework Arbitrum Orbit, gás pago em NELEX.

- **Rede:** Nelex Protocol
- **Chain ID (teste):** 777001
- **Gas token:** NELEX
- **Base L1 (teste):** Sepolia
- **Framework:** Arbitrum Orbit

## Arquitetura

```
Ethereum (Sepolia, L1)
   │  ponte (bridge)
   ▼
Nelex L2 (Orbit)
   ├── Sequenciador — ordena as transações
   ├── Batch poster — publica os lotes na L1
   ├── Validador — verifica os lotes
   ├── RPC — endpoint para carteiras e apps
   └── Explorador — transações, blocos e contratos
```

## Ordem de subida (teste)

1. Token NELEX na Sepolia (`deploy/`).
2. Criar a Orbit chain com NELEX como gas token.
3. Subir sequenciador e batch poster.
4. Configurar a ponte Sepolia ↔ Nelex.
5. Subir RPC e explorador de teste.
6. Testar: enviar NELEX, pagar gás em NELEX, usar a ponte.
7. Auditar e só então pensar em mainnet.

## Arquivos

- `orbit-config.md` — parâmetros da rede.
- `scripts/` — comandos de referência para subir a chain de teste.
- `docs/` — ponte, sequenciador e explorador.
