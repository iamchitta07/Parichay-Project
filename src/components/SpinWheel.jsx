import { RiArrowDropLeftLine } from "@remixicon/react";
import StatusBar from "./subcomponents/StatusBar";
import Question from "./subcomponents/Question";
import { useState } from "react";
import Wheel from "./subcomponents/Wheel";

const SpinWheel = () => {
  const [selected, setSelected] = useState("");
  return (
    <div className="h-screen w-full ">
      {/* XXX : Nav Done*/}
      <nav className="flex justify-between items-center px-20 pt-5 mb-5">
        <button className="bg-[#E14434] flex items-center rounded-xl py-1 pl-2 pr-10">
          <RiArrowDropLeftLine size={40} color="white" />
          <p className="text-white text-2xl font-semibold">Exit</p>
        </button>

        <div className="flex items-center gap-3">
          <p className="text-2xl font-semibold text-white">Hello! User! </p>
          <div className="h-15 w-15 rounded-full bg-[#EDABCA] flex justify-center items-center">
            <p className="text-white text-4xl font-semibold">U</p>
          </div>
        </div>
      </nav>
      <main className="grid grid-cols-2 h-full w-full">
        <div className="h-full w-full pl-20">
          <div className="h-[100px] flex justify-start items-center">
            {/* Status Bar TODO */}
            {/* <StatusBar /> */}
            <StatusBar type="error" />
          </div>
          <div>
            {/* Question Section */}
            <Question
              selectedOption={selected}
              onOptionChange={setSelected}
              onTranslate={() => alert("Translate clicked!")}
            />
          </div>
        </div>
        <div className="h-full w-full bg-zinc-300 pr-20">

            <Wheel/>

        </div>
      </main>
    </div>
  );
};

export default SpinWheel;
