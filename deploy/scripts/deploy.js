// Deploy do token NELEX na Sepolia (rede de teste)
// Uso: npx hardhat run scripts/deploy.js --network sepolia
const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploy com a conta:", deployer.address);
  const Nelex = await hre.ethers.getContractFactory("Nelex");
  const nelex = await Nelex.deploy(deployer.address);
  await nelex.waitForDeployment();
  console.log("NELEX deployado em:", await nelex.getAddress());
  console.log("Suprimento total: 7.000.000.000 NELEX");
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
