"use client";
import { useState } from "react";

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("About the Course");
  const [open, setOpen] = useState(0);

  const categories = ["About the Course", "About the Delivery", "Miscellaneous"];
  const faqs = [
    {
      question: "What types of corporate training programs does Accredian offer?",
      answer:
        "Accredian provides industry-specific, customizable training programs tailored to meet your organization's unique needs, covering domains like leadership, tech, data, and fintech.",
    },
    {
      question: "What domain specializations are available?",
      answer:
        "We offer expertise in various domains, including Leadership Development, Tech & Data, Fintech, Digital Business, Product Innovation, Operations Management, and Generative AI.",
    },
  ];

  return (
    <section id="faqs" className="w-full flex justify-center mt-16 sm:mt-16 md:py-12 xl:px-12 px-4">
      <div className="w-full max-w-[85rem]">
        <div className="w-full">
          <h2 className="text-2xl mx-1 md:text-4xl font-bold text-gray-900 leading-tight">
            Frequently Asked <span className="text-universal">Questions</span>
          </h2>
        </div>

        <div className="flex gap-4 mt-8 md:mt-12 md:flex-row flex-col">
          <div className="w-full md:flex-[0.3] relative">
            <div className="md:max-w-sm md:px-4 py-2 flex flex-row md:flex-col items-center gap-4 md:gap-6 max-w-[90vw] overflow-x-auto">
              {categories.map((category) => (
                <div
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    setOpen(0);
                  }}
                  className={`w-full max-w-[280px] rounded-md px-4 py-4 text-center cursor-pointer ${
                    activeCategory === category
                      ? "drop-shadow-lg md:drop-shadow-xl bg-white border"
                      : "border-2 border-neutral-300"
                  }`}
                >
                  <h1 className={`text-sm lg:text-lg font-semibold ${activeCategory === category ? "text-universal" : "text-neutral-500"}`}>
                    {category}
                  </h1>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full md:flex-[0.7] md:px-4 flex flex-col">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="bg-white border border-gray-300 rounded-xl p-3 mb-2">
                <button
                  onClick={() => setOpen(open === index ? -1 : index)}
                  className="flex items-center w-full gap-2 py-2 px-2"
                >
                  <h1 className="text-lg font-semibold w-full h-full text-left">{faq.question}</h1>
                  <span>{open === index ? "^" : "v"}</span>
                </button>
                {open === index && (
                  <div className="px-2 pb-2">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-6">
          <button className="px-6 py-3 bg-universal text-white font-semibold rounded-lg shadow-md transition duration-300">
            Enquire Now
          </button>
        </div>
      </div>
    </section>
  );
}
