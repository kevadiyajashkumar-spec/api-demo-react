import { useState } from "react";
import SearchBar from "./assets/componenets/search.jsx";
import getStockData from "./assets/componenets/api.jsx";
import StockList from "./assets/componenets/stocklist.jsx";
import Header from "./assets/componenets/header.jsx";
import Footer from "./assets/componenets/footer.jsx";

export default function App() {
  const [stocks, setStocks] = useState([]);

  const handleSearch = async (symbol) => {
    const data = await getStockData(symbol);
    console.log("Fetched Stock Data:", data);
    setStocks(data || []);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-grow text-center mt-10">
        <SearchBar onSubmit={handleSearch} />

        {stocks.length > 0 ? (
          <StockList stocks={stocks} />
        ) : (
          <p className="m-5 text-gray-500">
            Search a stock name or symbol to view results.
          </p>
        )}
      </main>

      <Footer />
    </div>
  );
}
