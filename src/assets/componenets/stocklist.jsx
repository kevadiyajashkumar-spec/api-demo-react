// src/assets/components/StockList.jsx
import StockItem from "./stockitem";

export default function StockList({ stocks }) {
  if (!stocks || stocks.length === 0) {
    return <p className="text-gray-400 text-center mt-6">No stocks found.</p>;
  }

  // Limit to top 10
  const topStocks = stocks.slice(0, 10);

  return (
    <div className="flex flex-wrap justify-center gap-6 p-6">
      {topStocks.map((stock, index) => (
        <StockItem key={index} stock={stock} />
      ))}
    </div>
  );
}
