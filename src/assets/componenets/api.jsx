import axios from "axios";

const API_KEY = "e2dfcd07ed874427a1a7b02ccd37d38f";
const BASE_URL = "https://api.twelvedata.com/symbol_search";

export default async function getStockData(keyword) {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        symbol: keyword,   // ✅ parameter name for Twelve Data
        apikey: API_KEY,
      },
    });

    console.log("Raw Response:", response.data);

    // ✅ Twelve Data returns an object with a "data" array
    if (response.data && response.data.data) {
      return response.data.data;
    } else {
      console.error("Unexpected data format:", response.data);
      return [];
    }
  } catch (error) {
    console.error("Error fetching stock data:", error);
    return [];
  }
}
