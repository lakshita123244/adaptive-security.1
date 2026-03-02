import { ethers } from "hardhat";
import { expect } from "chai";

describe("AdaptiveSecurity Gas Test", function () {

  it("Should deploy and update risk", async function () {

    const [backend] = await ethers.getSigners();

    const AdaptiveSecurity = await ethers.getContractFactory("AdaptiveSecurity");
    const contract = await AdaptiveSecurity.deploy(backend.address);
    await contract.waitForDeployment();

    await contract.updateRiskState(40);
    await contract.updateRiskState(60);
    await contract.updateRiskState(90);
    await contract.updateRiskState(20);

  });

});