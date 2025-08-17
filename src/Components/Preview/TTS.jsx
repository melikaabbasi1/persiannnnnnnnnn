import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SparklesIcon } from "@heroicons/react/24/outline";

const TTS = () => {
  const [text, setText] = useState("");
  const navigate = useNavigate();

  const handleClearText = () => {
    setText("");
  };
  const handleNavigate = () => {
    if (localStorage.getItem("email") && localStorage.getItem("email") != "") {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };
  return (
    <div className="shadow-lg p-4 rounded flex flex-col gap-3">
      {/* Text Area Option */}
      <div className="flex items-center flex-row-reverse gap-3 ">
        <button
          className="px-4 py-1 border border-stone-400 rounded-full text-stone-600 "
          onClick={handleClearText}
        >
          Clear Text
        </button>
        <span className="tracking-wider text-stone-600">
          {text.length}/1000
        </span>
      </div>
      {/* Text Area */}
      <textarea
        className="w-full h-56 border border-stone-400 rounded-lg outline-none p-5 text-lg shadow"
        placeholder="Enter your text here..."
        style={{ resize: "none" }}
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={1000}
      />
      {/* Model Selection */}
      <select className="border border-stone-400 rounded-lg p-2 w-max">
        <option>Male</option>
        <option>Female</option>
      </select>
      {/* Generate Button */}
      <button
        className="w-full flex items-center gap-2 justify-center text-white p-2 rounded-lg"
        style={{
          background:
            "linear-gradient(90deg, hsla(347, 89%, 61%, 1) 0%, hsla(242, 42%, 40%, 1) 100%)",
        }}
        onClick={handleNavigate}
      >
        <SparklesIcon className="size-5" />
        <span className="font-semibold">Generate</span>
      </button>
    </div>
  );
};

export default TTS;
