"use client";

import { useState } from "react";
import { FiEdit } from "react-icons/fi";

export default function Favorite() {
  const [input, setInput] = useState("");
  const [showInput, setShowInput] = useState(false);
  const [gameName, SetGameName] = useState("");
  return (
    <div className="w-full  bg-gray-900 p-4 h-40 rounded-lg flex flex-col justify-between text-white">
      <div className="flex gap-3 items-center">
        <button
          className="cursor-pointer hover:scale-105 transition-transform w-fit p-1"
          onClick={() => {
            setShowInput((state) => !state);
            if (input !== "") {
              SetGameName(input);
            }
            setInput("");
          }}
        >
          <FiEdit size={24} />
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full outline-none bg-white rounded-lg p-1 text-black"
          style={{ display: showInput === true ? "flex" : "none" }}
        />
      </div>
      <p className="text-lg font-bold ">
        {gameName !== "" ? `Jogo favorito: ${gameName}` : "Adicionar jogo"}
      </p>
    </div>
  );
}
