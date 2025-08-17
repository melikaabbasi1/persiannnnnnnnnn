import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isLogin, setIsLogin] = useState(false);
  useEffect(() => {
    if (localStorage.getItem("email") != "" && localStorage.getItem("email")) {
      setIsLogin(true);
    }
  }, []);
  return (
    <nav className="w-full px-4 py-4 shadow border-b border-stone-200 text-stone-800 bg-stone-100/10 ">
      <div className="max-w-screen-xl mx-auto flex justify-between  gap-5 items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img src="./logo.svg" alt="Persian TTS" className="w-10 h-10" />
          <span className="text-lg sm:text-2xl font-bold tracking-tighter">
            Persian TTS
          </span>
        </Link>
        {/* Buttons */}
        <div className="flex items-center gap-3 tracking-tight">
          <Link
            to="/pricing"
            className="px-4 py-1 rounded-lg shadow text-white font-semibold"
            style={{
              background:
                "linear-gradient(90deg, hsla(347, 89%, 61%, 1) 0%, hsla(242, 42%, 40%, 1) 100%)",
            }}
          >
            Pricing
          </Link>
          {isLogin ? (
            <Link
              to="/dashboard"
              className="px-4 py-1 rounded-lg border-2 border-[#903f7f] text-[#903f7f] font-semibold "
            >
              Dashboard
            </Link>
          ) : (
            <Link
              to="/login"
              className="px-4 py-1 rounded-lg border-2 border-[#903f7f] text-[#903f7f] font-semibold "
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
