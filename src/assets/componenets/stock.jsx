export default function Stock({ stock }) {
  if (!stock) {
    return <p className="m-5 text-gray-400 text-center">No stock data available.</p>;
  }

  // Detect positive or negative change
  const isPositive = parseFloat(stock["09. change"]) >= 0;

  return (
    <div className="
      bg-gradient-to-br from-gray-900 via-gray-800 to-black 
      text-white 
      p-6 
      m-6 
      rounded-2xl 
      shadow-lg 
      hover:shadow-2xl 
      hover:scale-105 
      transform 
      transition-all 
      duration-300 
      w-72 
      inline-block
    ">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold tracking-wide">
          {stock["01. symbol"]}
        </h2>
        <span
          className={`text-sm font-semibold px-2 py-1 rounded-md ${
            isPositive ? "bg-green-700" : "bg-red-700"
          }`}
        >
          {isPositive ? "▲ Up" : "▼ Down"}
        </span>
      </div>

      <div className="space-y-2">
        <p className="text-gray-400 text-sm">Latest Trading Day:</p>
        <p className="text-white font-medium text-lg">
          {stock["07. latest trading day"]}
        </p>

        <hr className="border-gray-700 my-3" />

        <div>
          <p className="text-gray-400 text-sm mb-1">Current Price</p>
          <p className="text-3xl font-bold text-green-400">
            ${stock["05. price"]}
          </p>
        </div>

        <div className="flex justify-between mt-3">
          <p className="text-gray-300">
            <b>Change:</b>{" "}
            <span className={isPositive ? "text-green-400" : "text-red-400"}>
              {stock["09. change"]}
            </span>
          </p>
          <p className={isPositive ? "text-green-400" : "text-red-400"}>
            {stock["10. change percent"]}
          </p>
        </div>
      </div>
    </div>
  );
}
