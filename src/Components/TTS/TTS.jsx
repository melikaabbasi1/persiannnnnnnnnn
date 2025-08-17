import { MicrophoneIcon, UserIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

function TTS() {
  const [text, setText] = useState("");

  const handleClearText = () => {
    setText("");
  };
  return (
    <section className="h-full w-full flex flex-col gap-5 px-7 pt-5 pb-12 tracking-tight text-stone-800 ">
      {/* Title */}
      <h2 className="text-2xl font-bold">Text To Speech</h2>
      {/* Content */}
      <div className="h-full w-full flex sm:flex-row flex-col gap-5">
        {/* Input */}
        <div className=" h-full w-full sm:w-3/4 flex flex-col gap-5">
          {/* Clear */}
          <div className="flex-row-reverse flex items-center gap-5">
            {/* Clear Button */}
            <button
              onClick={handleClearText}
              className="px-4 py-1 border font-medium text-sm border-stone-400 rounded-full hover:bg-stone-200/50"
            >
              Clear Text
            </button>
            {/* Text Lenght */}
            <span className="font-medium text-sm tracking-wide">
              {text.length}/1000
            </span>
          </div>
          {/* text area */}
          <textarea
            className=" h-full w-full border border-stone-400 rounded-lg outline-none p-5 text-lg "
            placeholder="Enter your text here..."
            style={{ resize: "none" }}
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={1000}
          />
        </div>
        {/* Option */}
        <div className="h-full w-full sm:w-1/4 flex flex-col gap-5 pt-5 sm:pt-14">
          {/* Language */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <UserIcon className="size-5 pl-1" />
              <label className="font-medium ">Select Voice</label>
            </div>
            <select className="px-3 py-2 rounded-lg border border-stone-400">
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>
          {/* Button */}
          <button
            className="w-full flex items-center gap-2 justify-center text-white p-2 rounded-lg hover:shadow"
            style={{
              background:
                "linear-gradient(90deg, hsla(347, 89%, 61%, 1) 0%, hsla(242, 42%, 40%, 1) 100%)",
            }}
          >
            Generate Speech
          </button>
          {/* Output */}
          <div className="w-full flex flex-col gap-3 pt-3">
            <div className="flex items-center gap-2">
              <MicrophoneIcon className="size-5 pl-1" />
              <label className="font-medium ">Output Voice</label>
            </div>
            <audio controls className="w-full" src=""></audio>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TTS;
