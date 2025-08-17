import { useState } from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import TTS from "../../Components/TTS/TTS";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import FTS from "../../Components/FTS/FTS";
import Fundamental from "../../Components/Fundamental/Fundamental";
import Profile from "../../Components/Profile/Profile";

function Dashboard() {
  const [activeOption, setActiveOption] = useState(0);
  const [isSidebarOpen, setIsSidabarOpen] = useState(false);
  const handleChnageActiveOption = (option) => {
    setActiveOption(option);
    setTimeout(() => {
      setIsSidabarOpen(false);
    }, 100);
  };
  return (
    <main className="relative flex w-screen h-screen">
      {/* side bar */}
      <div
        className={`lg:block hidden w-screen sm:min-w-[300px] sm:w-[300px] h-full`}
      >
        <Sidebar
          activeOption={activeOption}
          setActiveOption={handleChnageActiveOption}
        />
      </div>
      {/* Responsive sidebar hamburger icon */}
      <button
        className="fixed top-5 right-5 lg:hidden block"
        onClick={() => setIsSidabarOpen(true)}
      >
        <Bars3Icon className="size-5" />
      </button>
      {/* Responsive side bar */}
      {isSidebarOpen && (
        <div
          className={`lg:hidden absolute z-10 w-screen bg-white h-screen animate-fadeIn`}
        >
          <Sidebar
            activeOption={activeOption}
            setActiveOption={handleChnageActiveOption}
          />
          <button
            className="fixed top-5 right-5"
            onClick={() => setIsSidabarOpen(false)}
          >
            <XMarkIcon className="size-5" />
          </button>
        </div>
      )}
      {/* Items */}
      {activeOption == 0 && <TTS />}
      {activeOption == 1 && <FTS />}
      {activeOption == 2 && <Fundamental />}
      {activeOption == 3 && <Profile />}
    </main>
  );
}

export default Dashboard;
