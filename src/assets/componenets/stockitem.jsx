
export default function StockItem({ stock }) {
  return (
    <div
      className="
        bg-gradient-to-br from-gray-900 via-gray-800 to-black 
        text-white 
        p-5 
        rounded-2xl 
        shadow-lg 
        hover:shadow-2xl 
        hover:scale-105 
        transform 
        transition-all 
        duration-300 
        w-72
      "
    >
      <h2 className="text-xl font-semibold mb-2 text-green-400">
        {stock.symbol || "N/A"}
      </h2>
      <p className="text-lg text-gray-200 mb-1">{stock.instrument_name}</p>

      <div className="mt-3 text-sm text-gray-400 space-y-1">
        <p>
          <span className="font-semibold text-gray-300">Exchange:</span>{" "}
          {stock.exchange || "Unknown"}
        </p>
        <p>
          <span className="font-semibold text-gray-300">Country:</span>{" "}
          {stock.country || "Unknown"}
        </p>
        <p>
          <span className="font-semibold text-gray-300">Currency:</span>{" "}
          {stock.currency || "N/A"}
        </p>
      </div>
    </div>
  );
}
