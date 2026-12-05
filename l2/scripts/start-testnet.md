# Subir a Nelex L2 de teste — comandos de referência

> Estes comandos são o roteiro. Eles rodam no computador/servidor que vai hospedar a L2, não aqui no chat.

## 1. Pré-requisitos

- Docker e Docker Compose
- Node.js 20
- Token NELEX já deployado na Sepolia (ver `deploy/`)
- ETH de teste na Sepolia para o sequenciador e o batch poster

## 2. Criar a Orbit chain

Usar o `nitro` / `orbit` da Arbitrum com NELEX como gas token:

```bash
# Exemplo de referência — ajuste os endereços após o deploy do token
# parent-chain: sepolia
# chain-id: 777001
# gas-token: <endereço do NELEX na Sepolia>
```

## 3. Subir os serviços

```bash
docker compose up -d sequencer batch-poster validator rpc explorer
```

## 4. Testar

- Adicionar a rede Nelex (Chain ID 777001) na carteira.
- Enviar NELEX de teste.
- Fazer uma transação e confirmar que o gás foi pago em NELEX.
- Testar a ponte Sepolia ↔ Nelex.
