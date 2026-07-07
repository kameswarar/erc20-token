import { network } from "hardhat";

async function main() {

    // Connect to Hardhat Local Network
    const { ethers } = await network.connect();

    // Get Local Hardhat Accounts
    const [owner, spender, receiver] = await ethers.getSigners();

    // Contract Address
    const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

    // Connect Owner to Contract
    const token = await ethers.getContractAt(
        "MyToken",
        contractAddress,
        owner
    );

    console.log("\n==============================");
    console.log(" ERC20 TOKEN DEMO ");
    console.log("==============================");

    // 1. Token Name
    console.log("Name :", await token.name());

    // 2. Symbol
    console.log("Symbol :", await token.symbol());

    // 3. Decimals
    console.log("Decimals :", await token.decimals());

    // 4. Total Supply
    const totalSupply = await token.totalSupply();

    console.log(
        "Total Supply :",
        ethers.formatUnits(totalSupply, 18)
    );

    // 5. Owner Balance
    let ownerBalance = await token.balanceOf(owner.address);

    console.log(
        "Owner Balance :",
        ethers.formatUnits(ownerBalance, 18)
    );

    // ==========================================
    // Transfer
    // ==========================================

    console.log("\nTransfering 100 Tokens...");

const transferTx = await token.transfer(
    receiver.address,
    ethers.parseUnits("100", 18)
);

console.log("Transfer Tx Hash :", transferTx.hash);

const transferReceipt = await transferTx.wait();

console.log("Transfer Successful");
console.log("Block Number :", transferReceipt.blockNumber);
console.log("Gas Used :", transferReceipt.gasUsed.toString());
console.log("Status :", transferReceipt.status == 1 ? "Success" : "Failed");
    // ==========================================
    // Approve
    // ==========================================

   console.log("\nApproving 200 Tokens...");

const approveTx = await token.approve(
    spender.address,
    ethers.parseUnits("200",18)
);

console.log("Approve Tx Hash :", approveTx.hash);

const approveReceipt = await approveTx.wait();

console.log("Approval Successful");
console.log("Block Number :", approveReceipt.blockNumber);
console.log("Gas Used :", approveReceipt.gasUsed.toString());
console.log("Status :", approveReceipt.status == 1 ? "Success" : "Failed");

    // ==========================================
    // Allowance
    // ==========================================
 
    const allowance = await token.allowance(
        owner.address,
        spender.address
    );

    console.log(
        "Allowance :",
        ethers.formatUnits(allowance, 18)
    );

    // ==========================================
    // TransferFrom
    // ==========================================

  console.log("\nTransferFrom 50 Tokens...");

const spenderToken = await ethers.getContractAt(
    "MyToken",
    contractAddress,
    spender
);

const transferFromTx = await spenderToken.transferFrom(
    owner.address,
    receiver.address,
    ethers.parseUnits("50",18)
);

console.log("TransferFrom Tx Hash :", transferFromTx.hash);

const transferFromReceipt = await transferFromTx.wait();

console.log("TransferFrom Successful");
console.log("Block Number :", transferFromReceipt.blockNumber);
console.log("Gas Used :", transferFromReceipt.gasUsed.toString());
console.log("Status :", transferFromReceipt.status == 1 ? "Success" : "Failed");

    console.log("\n==============================");
    console.log(" DEMO COMPLETED ");
    console.log("==============================");
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});