import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRightStartOnRectangleIcon,
  BookOpenIcon,
  ChatBubbleBottomCenterIcon,
  DocumentTextIcon,
  UserIcon,
} from "@heroicons/react/24/outline";

function Sidebar({ activeOption, setActiveOption }) {
  const navigate = useNavigate();
  const handleLogOut = () => {
    localStorage.removeItem("email");
    navigate("/");
  };
  return (
    <section className="flex flex-col  gap-5 w-full border-r border-stone-300 tracking-tight text-stone-800 h-full pb-5">
      {/* Logo */}
      <Link
        to="/"
        className="flex items-center gap-2 border-b border-stone-300 px-5 py-3"
      >
        <img src="./logo.svg" alt="Persian TTS" className="w-10 h-10" />
        <span className="text-lg sm:text-2xl font-semibold tracking-tighter">
          Persian TTS
        </span>
      </Link>
      {/* Main Content */}
      <div className="flex flex-col gap-5 px-5 py-2 h-full">
        {/* Menu */}
        <div className="flex flex-col gap-2">
          <span className="uppercase text-stone-600 font-semibold text-xs pb-2 pl-4">
            Menu
          </span>
          <button
            className={`flex items-center gap-2 px-5 py-1 hover:bg-indigo-400/50 hover:text-stone-800 rounded-lg transition-colors ${
              activeOption === 0
                ? "bg-indigo-400/30 text-stone-800"
                : "text-stone-600"
            }`}
            onClick={() => setActiveOption(0)}
          >
            <ChatBubbleBottomCenterIcon className="size-4 font-bold" />
            <span className="font-medium">Text To Speech</span>
          </button>
          <button
            className={`flex items-center gap-2 px-5 py-1 hover:bg-indigo-400/50 hover:text-stone-800 rounded-lg transition-colors ${
              activeOption === 1
                ? "bg-indigo-400/30 text-stone-800"
                : "text-stone-600"
            }`}
            onClick={() => setActiveOption(1)}
          >
            <DocumentTextIcon className="size-4 font-bold" />
            <span className="font-medium">File To Speech</span>
          </button>
        </div>
        {/* Tutorial */}
        <div className="flex flex-col ">
          <span className="uppercase text-stone-600 font-semibold text-xs pb-2 pl-4">
            Tutorial
          </span>
          <button
            className={`flex items-center gap-2 px-5 py-1 hover:bg-indigo-400/50 hover:text-stone-800 rounded-lg transition-colors ${
              activeOption === 2
                ? "bg-indigo-400/30 text-stone-800"
                : "text-stone-600"
            }`}
            onClick={() => setActiveOption(2)}
          >
            <BookOpenIcon className="size-4 font-bold" />
            <span className="font-medium text-left">TTS Fundamental</span>
          </button>
        </div>
        {/* Options */}
        <div className="flex flex-col ">
          <span className="uppercase text-stone-600 font-semibold text-xs pb-2 pl-4">
            Options
          </span>
          <button
            className={`flex items-center gap-2 px-5 py-1 hover:bg-indigo-400/50 hover:text-stone-800 rounded-lg transition-colors ${
              activeOption === 3
                ? "bg-indigo-400/30 text-stone-800"
                : "text-stone-600"
            }`}
            onClick={() => setActiveOption(3)}
          >
            <UserIcon className="size-4 font-bold" />
            <span className="font-medium">Profile</span>
          </button>
        </div>
      </div>
      {/* Sign Out */}
      <button
        className={`mx-5  flex items-center justify-center gap-2 px-5 py-1 bg-indigo-800 text-white hover:bg-indigo-700 rounded-lg transition-colors`}
        onClick={handleLogOut}
      >
        <ArrowRightStartOnRectangleIcon className="size-4 font-bold" />
        <span className="font-medium">Sign Out</span>
      </button>
    </section>
  );
}

export default Sidebar;
