import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import PricingCard from "../../Components/PricingCard/PricingCard";
import Ripple from "../../Components/Ripple/Ripple";

const features = [
  { name: "2 team members", available: true },
  { name: "20GB Cloud storage", available: true },
  { name: "Integration help", available: true },
  { name: "Sketch Files", available: false },
  { name: "API Access", available: false },
  { name: "Complete documentation", available: false },
  { name: "24×7 phone & email support", available: false },
];

const additionalFeatures = [
  { name: "5 team members", available: true },
  { name: "100GB Cloud storage", available: true },
  { name: "Priority integration help", available: true },
  { name: "Sketch Files", available: true },
  { name: "API Access", available: true },
  { name: "Complete documentation", available: false },
  { name: "24×7 phone & email support", available: false },
];

const premiumFeatures = [
  { name: "Unlimited team members", available: true },
  { name: "1TB Cloud storage", available: true },
  { name: "Dedicated integration help", available: true },
  { name: "Sketch Files", available: true },
  { name: "API Access", available: true },
  { name: "Complete documentation", available: true },
  { name: "24×7 phone & email support", available: true },
];

function Pricing() {
  return (
    <div className="w-full min-h-screen flex flex-col gap-10 justify-between  ">
      <Navbar />
      <Ripple className="hidden md:block w-full -z-10" />
      <section className="text-center flex flex-col gap-3 pb-10">
        <h2 className="text-xl font-bold text-violet-700">Pricing</h2>
        <p className=" text-6xl font-black text-stone-800">
          Choose the right plan for you
        </p>
        <p className=" text-md text-stone-500">
          Convert your text to natural-sounding speech with our AI-powered voice
          generator
        </p>
      </section>
      <section className="relative w-full max-w-screen-xl mx-auto text-stone-800 tracking-tight px-5 flex flex-col lg:flex-row items-center justify-center gap-10">
        <PricingCard planName="Free Plan" price="0" features={features} />
        <PricingCard
          planName="Premium Plan"
          price="69"
          features={premiumFeatures}
          isImportant={true}
        />
        <PricingCard
          planName="Standard Plan"
          price="49"
          features={additionalFeatures}
        />
      </section>
      <Footer />
    </div>
  );
}

export default Pricing;
