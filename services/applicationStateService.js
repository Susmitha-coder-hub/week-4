// services/applicationStateService.js

const VALID_TRANSITIONS = {
  Applied: ["Shortlisted", "Rejected"],
  Shortlisted: ["Interview", "Rejected"],
  Interview: ["Offer", "Rejected"],
  Offer: ["Hired", "Rejected"],
  Hired: [],
  Rejected: [],
};

// Function to check if a transition is valid
const canTransition = (currentStage, nextStage) => {
  return VALID_TRANSITIONS[currentStage]?.includes(nextStage);
};

module.exports = { VALID_TRANSITIONS, canTransition };
