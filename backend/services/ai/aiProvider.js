const generateWithOllama = require("./providers/ollamaProvider");
const generateWithGemini = require("./providers/geminiProvider");

const generateAIResponse = async (
  prompt,
  provider = process.env.AI_PROVIDER || "ollama",
) => {
  switch (provider) {
    case "ollama":
      return generateWithOllama(prompt);

    case "gemini":
      return generateWithGemini(prompt);

    default:
      throw new Error(`Unsupported AI provider: ${provider}`);
  }
};

module.exports = generateAIResponse;
