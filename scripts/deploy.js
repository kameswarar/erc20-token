import { network } from "hardhat";

async function main() {
  // Connect to the selected network
  const { ethers } = await network.connect();

  // Get the contract factory
  const Token = await ethers.getContractFactory("MyToken");

  // Deploy the contract
  const token = await Token.deploy();

  // Wait for deployment
  await token.waitForDeployment();

  console.log("=================================");
  console.log("✅ Contract Deployed Successfully!");
  console.log("Contract Address:", await token.getAddress());
  console.log("=================================");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});