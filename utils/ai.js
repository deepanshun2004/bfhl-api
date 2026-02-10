const axios = require("axios");

module.exports = async function(question) {
  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [{ text: question }]
          }
        ]
      }
    );

    const text = response.data.candidates[0].content.parts[0].text;

    // Return strictly first word only
    return text.trim().split(/\s+/)[0];

  } catch (err) {
    console.error(err.response?.data || err.message);
    throw new Error("AI service unavailable");
  }
};
