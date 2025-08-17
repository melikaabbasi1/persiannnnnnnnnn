import { Link } from "react-router-dom";
import Ripple from "../Ripple/Ripple";

function Header() {
  return (
    <header className="max-w-screen-xl w-full lg:w-1/2 mx-auto flex flex-col items-center justify-center gap-7 min-h-screen h-max  md:min-h-[70vh] md:h-[70vh] text-center tracking-tight text-stone-800 px-5">
      <Ripple className="hidden md:block w-full -z-10" />
      <h1 className="text-6xl font-black">
        Free text to speech for{" "}
        <span
          style={{
            background:
              "linear-gradient(90deg, hsla(347, 89%, 61%, 1) 0%, hsla(242, 42%, 40%, 1) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Persian Language
        </span>{" "}
        with AI
      </h1>
      <p className="text-stone-600">
        Experience the beauty of the Persian language with our advanced
        text-to-speech technology. Transform your written content into
        natural-sounding audio, perfect for learning, accessibility, and
        enhancing your digital projects.
      </p>
      <div className="flex items-center gap-5">
        <Link
          to="/pricing"
          className="px-4 py-2 rounded-lg shadow text-white font-semibold"
          style={{
            background:
              "linear-gradient(90deg, hsla(347, 89%, 61%, 1) 0%, hsla(242, 42%, 40%, 1) 100%)",
          }}
        >
          Pricing
        </Link>
        <a
          href="https://aws.amazon.com/polly/what-is-text-to-speech/"
          className="px-4 py-2 rounded-lg border border-stone-600"
          target="_blank"
        >
          Learn more
        </a>
      </div>
    </header>
  );
}

export default Header;
