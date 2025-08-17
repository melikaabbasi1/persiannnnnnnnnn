import "./App.css";
import FrequentQuestion from "./Components/FrequentQuestion/FrequentQuestion";
import Description from "./Components/Description/Description";

import Header from "./Components/Header/Header";
import Navbar from "./Components/Navbar/Navbar";
import Preview from "./Components/Preview/Preview";
import UserOpinion from "./Components/UserOpinion/UserOpinion";
import Footer from "./Components/Footer/Footer";

function App() {
  return (
    <div className="w-full flex flex-col gap-5 ">
      <Navbar />
      <Header />
      <Preview />
      <Description />
      <UserOpinion />
      <FrequentQuestion />
      <Footer />
    </div>
  );
}

export default App;
