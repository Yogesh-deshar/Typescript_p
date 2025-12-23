import { useContext } from "react";
import { TheamContext } from "./theme-context";

function Theamswitch() {
  const { theme, toggleTheme } = useContext(TheamContext);

  console.log(theme, "theme");
  return (
    <>
      <div
        className={`flex justify-center items-center border w-[200px] h-[200px] ${
          theme === "dark"
            ? "bg-gray-800 text-white"
            : "bg-gray-100 text-gray-900"
        }`}
      >
        <button
          className="bg-gray-300 rounded-full px-3 py-2"
          onClick={toggleTheme}
        >
          Toggle Theme
        </button>
      </div>
    </>
  );
}

export default Theamswitch;
