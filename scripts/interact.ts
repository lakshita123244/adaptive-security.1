import { ethers } from "hardhat";

async function main() {

  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

  const contract = await ethers.getContractAt(
    "AdaptiveSecurity",
    contractAddress
  );

  console.log("Initial State:", await contract.currentState());
  console.log("Initial Risk:", (await contract.riskScore()).toString());

  // Set Suspicious (60)
  let tx = await contract.updateRiskState(60);
  await tx.wait();

  console.log("After 60 Risk:");
  console.log("State:", await contract.currentState());

  // Set Emergency (90)
  tx = await contract.updateRiskState(90);
  await tx.wait();

  console.log("After 90 Risk:");
  console.log("State:", await contract.currentState());
  console.log("Emergency Mode:", await contract.emergencyMode());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});