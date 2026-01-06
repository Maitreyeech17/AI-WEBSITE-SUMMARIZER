import axios from "axios";

const HF_API_URL =
  "https://router.huggingface.co/hf-inference/models/facebook/bart-large-cnn";

export async function generateSummary(text) {
  if (!text || text.trim().length < 50) {
    return "Not enough content to summarize.";
  }

  try {
    const response = await axios.post(
      HF_API_URL,
      {
        inputs: `Article:\n${text}`,

        parameters: {
          max_length: 160,
          min_length: 70,
          do_sample: false,
          length_penalty: 2.0
        }
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HUGGING_API_KEY}`,
          "Content-Type": "application/json"
        },
        timeout: 20000
      }
    );

    if (Array.isArray(response.data) && response.data[0]?.summary_text) {
      return response.data[0].summary_text;
    }

    return "Summary could not be generated.";

  } catch (error) {
    console.error("Hugging Face AI Error:", error.response?.data || error.message);
    return "Summary failed.";
  }
}
