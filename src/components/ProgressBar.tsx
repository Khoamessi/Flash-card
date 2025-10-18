import questions from "./Question";

interface ProgressBarProps {
  index: number;
}

export default function ProgressBar({ index }: ProgressBarProps) {
  return (
    <div className="mt-4 w-full h-11 rounded-xl border-2 border-zinc-400 flex items-center relative ">
      <div
        style={{ width: `${(index * 100) / (questions.length - 1)}%` }}
        className={`m-1  h-8 bg-neutral-300 rounded-lg flex items-center justify-center`}
      >
        <p
          style={{
            marginLeft:
              (index * 100) / (questions.length - 1) == 0 ? "20px" : "0px",
          }}
        >
          {((index * 100) / (questions.length - 1)).toFixed(0)}%
        </p>
      </div>
      <span className="absolute right-2">
        {index + 1} of {questions.length}
      </span>
    </div>
  );
}
