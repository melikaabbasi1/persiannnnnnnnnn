import { CheckCircleIcon } from "@heroicons/react/24/solid";

function PricingCard({ planName, price, features, isImportant = false }) {
  return (
    <section
      className={`w-full h-max p-6 bg-white border border-gray-200 rounded-lg transition-shadow duration-300 ease-in-out ${
        isImportant
          ? "shadow-xl border-2 border-violet-700"
          : "shadow-sm bg-white/70"
      } sm:p-8 hover:shadow-2xl`}
    >
      <h5 className="mb-4 text-2xl font-semibold text-gray-800">{planName}</h5>
      <div className="flex items-baseline text-gray-900">
        <span className="text-4xl font-bold">$</span>
        <span className="text-6xl font-extrabold tracking-tight">{price}</span>
        <span className="ms-1 text-xl font-medium text-gray-500">/month</span>
      </div>
      <ul role="list" className="space-y-4 my-6">
        {features.map((feature, index) => (
          <li
            key={index}
            className={`flex items-center ${
              feature.available ? "" : "line-through decoration-gray-500"
            }`}
          >
            <CheckCircleIcon
              className={`h-5 w-5 ${
                feature.available ? "text-blue-600" : "text-gray-400"
              }`}
            />
            <span className="text-base font-normal leading-tight text-gray-600 ms-3">
              {feature.name}
            </span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        style={{
          background:
            "linear-gradient(90deg, hsla(347, 89%, 61%, 1) 0%, hsla(242, 42%, 40%, 1) 100%)",
        }}
        className="w-full text-white  focus:outline-none  font-medium rounded-lg text-lg px-6 py-3 transition duration-200"
      >
        Choose Plan
      </button>
    </section>
  );
}

export default PricingCard;
