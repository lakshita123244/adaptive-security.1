import { ethers } from "hardhat";

async function main() {

  const [backend] = await ethers.getSigners();

  console.log("Backend:", backend.address);

  const AdaptiveSecurity = await ethers.getContractFactory("AdaptiveSecurity");
  const contract = await AdaptiveSecurity.deploy(backend.address);

  await contract.waitForDeployment();

  console.log("Contract Deployed!");

  // Initial State
  console.log("Initial State:", await contract.currentState());

  // Set Suspicious
  let tx = await contract.updateRiskState(60);
  await tx.wait();
  console.log("After Risk 60 (Suspicious) -> State:", await contract.currentState());

  // Set Emergency
  tx = await contract.updateRiskState(90);
  await tx.wait();
  console.log("After Risk 90 (Emergency) -> State:", await contract.currentState());

  // Reduce Risk
  tx = await contract.updateRiskState(30);
  await tx.wait();
  console.log("After Risk 30 (Back to Normal?) -> State:", await contract.currentState());

}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});