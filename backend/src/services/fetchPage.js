import axios from "axios";

export async function fetchPage(url) {
  const response = await axios.get(url, {
    timeout: 10000,
    headers: {
      "User-Agent": "Mozilla/5.0"
    }
  });
  return response.data;
}
