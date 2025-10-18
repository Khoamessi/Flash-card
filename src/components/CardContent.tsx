import { useState } from "react";
import questions from "./Question";

interface CardContentProps {
  index: number;
  setIndex: (index: number) => void;
}
export default function CardContent({ index, setIndex }: CardContentProps) {
  const [showAnswer, setShowAnswer] = useState(false);
  const [question, answer] = questions[index];
  return (
    <div className="p-2 w-full h-[45vh] mt-4 rounded-xl border-2 gap-2 border-zinc-400 flex flex-col ">
      <div
        className={
          " w-full h-full bg-zinc-200 rounded-lg flex items-center justify-center text-center " +
          (!showAnswer
            ? "px-36 text-lg font-bold text-neutral-900"
            : "px-8 text-lg font-semibold text-neutral-700")
        }
      >
        {showAnswer ? answer : question}
      </div>
      <div className=" font-bold text-neutral-500 w-full p-2 bg-zinc-200 rounded-lg flex items-center px-4 justify-between">
        <span onClick={() => setIndex(index === 0 ? 0 : index - 1)}>
          {"< Previous"}
        </span>
        <span
          className="text-neutral-900 hover:bg-zinc-300 px-4 py-0.5 rounded-lg cursor-pointer focus:border-2 focus:border-zinc-600"
          onClick={() => setShowAnswer(!showAnswer)}
        >
          {showAnswer ? "Hide Answer" : "Show Answer"}
        </span>
        <span
          onClick={() =>
            setIndex(index === questions.length - 1 ? index : index + 1)
          }
        >
          {"Next >"}
        </span>
      </div>
    </div>
  );
}
