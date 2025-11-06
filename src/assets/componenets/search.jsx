
import { useState } from "react";

export default function SearchBar({ onSubmit }) {
  const [term, setTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (term.trim() !== "") {
      onSubmit(term);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search stock symbol (e.g., AAPL, TSLA)"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          className="m-5 p-3 w-1/3"
        />
        <button
          type="submit"
          className=" m-5 p-3 rounded-md bg-black text-white "
        >
          Search
        </button>
      </form>
    </div>
  );
}
