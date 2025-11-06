// src/assets/components/Footer.jsx
export default function Footer() {
  return (
    <footer
      className="
        bg-gradient-to-r from-black via-gray-800 to-gray-900
        text-gray-400
        text-center
        py-4
        mt-12
        border-t border-gray-700
      "
    >
      <p className="text-sm">
        © {new Date().getFullYear()} <span className="text-green-400">Stock Insight</span>
      </p>
    </footer>
  );
}
