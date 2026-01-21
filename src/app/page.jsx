"use client";
import React, { useState } from "react";

export default function Home() {
  return (
    <div className=" flex items-center justify-center p-10">
      <Card />
    </div>
  );
}
const questions = [
  {
    Question: "Do I have to allow the use of cookies?",
    answer:
      "Unicorn vinyl poutine brooklyn, next level direct trade iceland. Shaman copper mug church-key coloring book, whatever poutine normcore fixie cred kickstarter post-ironic street art.",
  },
  {
    Question: "How do I change my My Page password?",
    answer:
      "Coloring book forage photo booth gentrify lumbersexual. Migas chillwave poutine synth shoreditch, enamel pin thundercats fashion axe roof party polaroid chartreuse.",
  },
  {
    Question: "What is BankID?",
    answer:
      "Enamel pin fam sustainable woke whatever venmo. Authentic asymmetrical put a bird on it, lumbersexual activated charcoal kinfolk banjo cred pickled sartorial.",
  },
  {
    Question: "Whose birth number can I use?",
    answer:
      "Edison bulb direct trade gentrify beard lo-fi seitan sustainable roof party franzen occupy squid. Knausgaard cronut succulents, scenester readymade shabby chic lyft. Copper mug meh vegan gentrify.",
  },
  {
    Question: "When do I recieve a password ordered by letter?",
    answer:
      "Locavore franzen fashion axe live-edge neutra irony synth af tilde shabby chic man braid chillwave waistcoat copper mug messenger bag. Banjo snackwave blog, microdosing thundercats migas vaporware viral lo-fi seitan",
  },
];

const Card = () => {
  const [seeQuestion, setSeeQuestion] = useState([]);
  const toggleQuestion = (index) => {
    setSeeQuestion((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div
      className="bg-white w-200 min-h-screen p-8
     shadow-xl hover:shadow-2xl duration-300 
     flex flex-col rounded-sm"
    >
      <h1 className="text-5xl text-[#164e63] flex justify-center">Questions</h1>
      <div>
        {questions.map((item, index) => (
          <div
            className="p-2 border-2 border-gray-200 shadow-xl flex-col  mt-10"
            key={index}
          >
            <button
              className="w-full p-2 flex items-center justify-between gap-4 text-left"
              onClick={() => toggleQuestion(index)}
            >
              {" "}
              <span className="flex items-center justify-between gap-4 text-[#164e63] text-xl">
                {item.Question}
              </span>
              <span
                className=" inline-flex items-center justify-center
             w-8 h-8
             bg-[#164e63] text-white
             rounded-full "
              >
                {seeQuestion.includes(index) ? "-" : "+"}
              </span>
            </button>
            {seeQuestion.includes(index) && (
              <p className=" mt-3 text-[#164e63]">{item.answer}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
