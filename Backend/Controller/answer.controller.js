import Answer from "../Models/answer.model.js";


const keywords = [
  ["react", "lifecycle", "component"],
  ["strength", "weakness"],
  ["react", "state", "props", "hooks"],
  ["error", "try", "catch", "node.js"],
  ["company", "role", "interest", "team"]
];


const calculateScore = (answers) => {
  let score = 0;
  answers.forEach((answer, i) => {
    if (!answer) return;
    // Keyword points
    keywords[i]?.forEach((word) => {
      if (answer.toLowerCase().includes(word)) score += 2;
    });
    // Bonus point for length > 20 chars
    if (answer.length > 20) score += 1;
  });
  return score;
};

export const saveAnswers = async (req, res) => {
  try {
    const { userId, answers } = req.body;
    if (!userId || !answers || !answers.length) {
      return res.status(400).json({ message: "Invalid data" });
    }

    const score = calculateScore(answers);

    const newAnswer = new Answer({ userId, answers, score });
    await newAnswer.save();

    res.json({ message: "Answers saved successfully", score });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
