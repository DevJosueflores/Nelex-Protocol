const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Nelex", function () {
  it("Deve ter suprimento total de 7 bilhões e dar tudo ao deployer", async function () {
    const [owner] = await ethers.getSigners();
    const Nelex = await ethers.getContractFactory("Nelex");
    const nelex = await Nelex.deploy(owner.address);
    expect(await nelex.name()).to.equal("Nelex Protocol");
    expect(await nelex.symbol()).to.equal("NELEX");
    expect(await nelex.decimals()).to.equal(18);
    expect(await nelex.totalSupply()).to.equal(ethers.parseEther("7000000000"));
    expect(await nelex.balanceOf(owner.address)).to.equal(ethers.parseEther("7000000000"));
  });
});
