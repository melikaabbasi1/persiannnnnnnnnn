import React, { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline"; // Import the ChevronDown icon

function FrequentQuestion() {
  const [openIndex, setOpenIndex] = useState(null);

  const questions = [
    {
      question: "What is a Persian text-to-speech model?",
      answer:
        "A Persian text-to-speech model converts written Persian text into spoken words using artificial intelligence.",
    },
    {
      question: "How accurate is the Persian text-to-speech model?",
      answer:
        "The accuracy of the model depends on the quality of the training data, but it generally provides high-quality and natural-sounding speech.",
    },
    {
      question: "What applications can use the Persian text-to-speech model?",
      answer:
        "It can be used in various applications such as virtual assistants, audiobooks, language learning tools, and accessibility features.",
    },
    {
      question: "Is the Persian text-to-speech model available for free?",
      answer:
        "Some models are available for free, while others may require a subscription or one-time purchase for commercial use.",
    },
    {
      question: "Can the model handle different Persian dialects?",
      answer:
        "Yes, many models are designed to accommodate various Persian dialects, though performance may vary by dialect.",
    },
    {
      question: "What platforms support the Persian text-to-speech model?",
      answer:
        "The model can be integrated into web applications, mobile apps, and desktop software across various platforms.",
    },
    {
      question:
        "How can I improve the pronunciation of the text-to-speech output?",
      answer:
        "You can improve pronunciation by providing context, using phonetic spelling, or adjusting the model's parameters if supported.",
    },
    {
      question: "Is there a limit to the length of text I can input?",
      answer:
        "Most models have a character limit for input text, typically ranging from a few hundred to a few thousand characters.",
    },
    {
      question: "Can I customize the voice used in the text-to-speech output?",
      answer:
        "Many models offer options to choose from different voices, accents, and even emotional tones for the speech output.",
    },
    {
      question:
        "How do I integrate the Persian text-to-speech model into my application?",
      answer:
        "Integration usually involves using an API or SDK provided by the model's developers, along with documentation for implementation.",
    },
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative max-w-screen-xl w-full mx-auto flex flex-col gap-5 text-stone-800 tracking-tight px-5 py-20 ">
      <h2 className="text-center font-bold text-4xl mb-6">
        Frequently Asked Questions
      </h2>
      <div className="accordion space-y-2">
        {questions.map((item, index) => (
          <div
            key={index}
            className="border rounded-lg shadow-md overflow-hidden"
          >
            <button
              className={`w-full text-left py-4 px-5 transition duration-300 ease-in-out flex items-center justify-between 
                ${
                  openIndex === index
                    ? "bg-indigo-950 text-white animate-fadeIn"
                    : "bg-white text-stone-800 hover:bg-indigo-100"
                }`}
              onClick={() => toggleAccordion(index)}
            >
              <span className="font-semibold text-lg">{item.question}</span>
              <ChevronDownIcon
                className={`h-5 w-5 transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>
            {openIndex === index && (
              <div className="py-4 px-5 bg-gray-100 ">{item.answer}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FrequentQuestion;
