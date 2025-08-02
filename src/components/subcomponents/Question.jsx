import React from "react";

const Question = ({
  question = "What are the historical, cultural, and economic  that have contributed to development as a major metropolitan city in India,  how do its colonial heritage and contemporary shape its unique urban identity today?",
  options = ["New Delhi", "Kolkata"],
  onTranslate,
  selectedOption,
  onOptionChange,
}) => {
  return (
    <div className="max-w-3xl font-sans bg-white p-5 rounded-2xl mt-50 mr-10">
      <div className="bg-[#D9D9D9] rounded-xl text-justify px-5 pt-3 pb-8 text-2xl font-medium mb-2">
        {question}
      </div>
      <div className="flex justify-end mb-2">
        <button
          className="bg-cyan-300 text-gray-900 rounded-md px-4 py-1 font-medium hover:bg-cyan-400 transition"
          onClick={onTranslate}
        >
          Translate?
        </button>
      </div>
      <div>
        {options.map((opt) => (
          <label
            key={opt}
            className="flex items-center bg-gray-300 rounded-xl px-5 py-4 mb-4 text-lg cursor-pointer font-medium hover:bg-gray-400 transition"
          >
            <input
              type="radio"
              name="option"
              value={opt}
              checked={selectedOption === opt}
              onChange={() => onOptionChange(opt)}
              className="mr-4 w-8 h-8 accent-sky-400"
            />
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
};

export default Question;
