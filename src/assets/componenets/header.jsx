// src/assets/components/Header.jsx
export default function Header() {
  return (
    <header
      className="
        bg-gradient-to-r from-gray-900 via-gray-800 to-black
        text-white
        py-5
        shadow-md
        flex
        justify-center
        items-center
      "
    >
      <h1 className="text-3xl md:text-4xl font-bold tracking-wide">
         Global Stock Finder
      </h1>
    </header>
  );
}
