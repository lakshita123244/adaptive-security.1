// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract AdaptiveSecurity {

    // ==============================
    // 🔹 1. FSM STATES
    // ==============================

    enum State {
        Normal,
        Suspicious,
        Emergency
    }

    State public currentState;

    // ==============================
    // 🔹 2. CORE VARIABLES
    // ==============================

    uint256 public riskScore;
    uint256 public suspicionThreshold = 50;
    uint256 public emergencyThreshold = 75;

    bool public emergencyMode;
    address public backend;

    // ==============================
    // 🔹 3. EVENTS (For Maya)
    // ==============================

    event RiskUpdated(uint256 newRisk);
    event EmergencyActivated(uint256 risk);
    event SuspicionDetected(uint256 risk);
    event NormalStateRestored(uint256 risk);

    // ==============================
    // 🔹 4. MODIFIERS
    // ==============================

    modifier onlyBackend() {
        require(msg.sender == backend, "Not authorized");
        _;
    }

    modifier notEmergency() {
        require(!emergencyMode, "System in emergency mode");
        _;
    }

    // ==============================
    // 🔹 5. CONSTRUCTOR
    // ==============================

    constructor(address _backend) {
        backend = _backend;
        currentState = State.Normal;
    }

    // ==============================
    // 🔹 6. MAIN FUNCTION (San Calls This)
    // ==============================

    function updateRiskState(uint256 newRisk) external onlyBackend {

        require(newRisk <= 100, "Risk must be 0-100");

        riskScore = newRisk;

        if (newRisk >= emergencyThreshold) {
            currentState = State.Emergency;
            emergencyMode = true;
            emit EmergencyActivated(newRisk);
        }
        else if (newRisk >= suspicionThreshold) {
            currentState = State.Suspicious;
            emergencyMode = false;
            emit SuspicionDetected(newRisk);
        }
        else {
            currentState = State.Normal;
            emergencyMode = false;
            emit NormalStateRestored(newRisk);
        }

        emit RiskUpdated(newRisk);
    }

    // ==============================
    // 🔹 7. Example Protected Function
    // ==============================

    function secureAction() external notEmergency {
        // Example sensitive logic
    }
}