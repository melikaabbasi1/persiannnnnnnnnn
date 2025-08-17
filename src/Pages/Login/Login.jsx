import { useState } from "react";
import { FingerPrintIcon } from "@heroicons/react/24/outline";
import Footer from "../../Components/Footer/Footer";
import Navbar from "../../Components/Navbar/Navbar";
import Ripple from "../../Components/Ripple/Ripple";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const handleSubmit = () => {
    if (email != "") {
      localStorage.setItem("email", email);
      navigate("/");
    }
  };
  return (
    <div className="w-full h-full min-h-screen flex flex-col gap-5 ">
      <Navbar />
      <section className="relative max-w-screen-xl w-full lg:w-2/3 mx-auto flex flex-col items-center justify-center gap-7 min-h-screen h-max  md:min-h-[70vh] md:h-[70vh] text-center tracking-tight text-stone-800 px-5">
        <Ripple className="hidden md:block w-full -z-10" />
        <div className="w-full flex h-1/2 md:flex-row flex-col-reverse rounded shadow overflow-hidden">
          <img className="md:h-full h-[300px] w-full" src="./login.jpg" />
          <div className="w-full h-full flex flex-col gap-7 p-10 bg-white/80">
            {/* title */}
            <div className="w-full flex items-center gap-3">
              <FingerPrintIcon className="size-7" />
              <h1 className="w-max text-3xl font-semibold">
                Welcome to Persian TTS
              </h1>
            </div>
            {/* form */}
            <form className="h-max flex flex-col gap-5" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-2 items-start">
                <input
                  type="email"
                  className="w-full py-2 px-4 bg-transparent outline-none border border-stone-400/50 rounded shadow-sm"
                  placeholder="Enter your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <button
                className="w-full flex items-center justify-center gap-5 px-4 py-2 border border-stone-400/50 rounded hover:shadow-sm text-white font-medium"
                style={{
                  background:
                    "linear-gradient(90deg, hsla(347, 89%, 61%, 1) 0%, hsla(242, 42%, 40%, 1) 100%)",
                }}
                type="submit"
              >
                Sign in
              </button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Login;
