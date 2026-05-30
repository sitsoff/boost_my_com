import React from "react";

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  variant?: "default" | "minimal";
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
  question,
  answer,
  isOpen,
  onToggle,
  variant = "default",
}) => {
  if (variant === "minimal") {
    return (
      <div
        className="border-b border-white/10 py-5 cursor-pointer group"
        onClick={onToggle}
      >
        <div className="flex items-center justify-between gap-6">
          <span className="text-[18px] font-semibold text-white group-hover:text-white/90 transition-colors">
            {question}
          </span>
          <span className="flex-shrink-0 text-white/40 text-xl leading-none transition-transform duration-200">
            {isOpen ? "−" : "+"}
          </span>
        </div>
        {isOpen && (
          <p className="mt-3 text-[15px] text-white/50 leading-relaxed pr-8">
            {answer}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl border border-zinc-200 px-5 py-4 cursor-pointer transition-all ${
        isOpen ? "bg-white shadow-sm" : "bg-zinc-50 hover:bg-zinc-100"
      }`}
      onClick={onToggle}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-medium text-black">{question}</span>
        <span className="flex-shrink-0 text-xl text-zinc-500 leading-none">
          {isOpen ? "−" : "+"}
        </span>
      </div>
      {isOpen && (
        <p className="mt-3 text-sm text-zinc-500 leading-relaxed">{answer}</p>
      )}
    </div>
  );
};
