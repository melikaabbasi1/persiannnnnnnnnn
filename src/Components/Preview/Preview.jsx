import { useState } from "react";
import {
  ChatBubbleBottomCenterIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import TTS from "./TTS";
import FTS from "./FTS";

function Preview() {
  const [type, setType] = useState(0);
  console.log("rendrer");

  return (
    <section className="relative max-w-screen-xl w-full lg:w-1/2 mx-auto flex flex-col gap-5 text-stone-800 tracking-tight px-5 ">
      {/* Text to speech or file to speech */}
      <div className="w-full flex items-center justify-start gap-5">
        <button
          className={`flex items-center gap-2 px-4 py-1 border border-stone-800 font-semibold transition-colors rounded-full text-sm ${
            type == 0 ? "bg-stone-400/20" : "bg-transparent"
          }`}
          onClick={() => setType(0)}
        >
          <ChatBubbleBottomCenterIcon className="size-5" />
          <span>Text-to-Speech</span>
        </button>
        <button
          className={`flex items-center gap-2 px-4 py-1 border border-stone-800 font-semibold transition-colors rounded-full text-sm ${
            type == 1 ? "bg-stone-400/20" : "bg-transparent"
          }`}
          onClick={() => setType(1)}
        >
          <DocumentTextIcon className="size-5" />
          <span>File-to-Speech</span>
        </button>
      </div>
      {type == 0 ? <TTS /> : <FTS />}
    </section>
  );
}

export default Preview;
