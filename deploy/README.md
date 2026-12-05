# Deploy do NELEX — rede de teste Sepolia

1. Instale as dependências:
   ```bash
   cd deploy
   npm install
   ```
2. Copie `.env.example` para `.env` e preencha com uma RPC da Sepolia e uma chave de teste (nunca use chave com dinheiro real).
3. Compile e teste:
   ```bash
   npx hardhat compile
   npx hardhat test
   ```
4. Deploy na Sepolia:
   ```bash
   npx hardhat run scripts/deploy.js --network sepolia
   ```

O contrato deployado é `contracts/Nelex.sol` (copie-o para `deploy/contracts/` antes de compilar, ou ajuste o caminho).
