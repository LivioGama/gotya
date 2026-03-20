import React from "react";

interface TerminalWindowProps {
  title?: string;
  children: React.ReactNode;
}

export const TerminalWindow = ({
  title = "terminal",
  children,
}: TerminalWindowProps) => {
  const handleClick = () => {
    const input = document.querySelector<HTMLInputElement>('[data-testid="password-input"]');
    input?.focus();
  };

  return (
    <div
      onClick={handleClick}
      className="w-full min-w-[500px] rounded-lg overflow-hidden border border-brand-primary border-opacity-30 bg-white/5 backdrop-blur-sm cursor-text"
    >
      {/* Header with traffic light dots */}
      <div className="bg-white/5 px-4 py-3 flex items-center gap-3 border-b border-white/10">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-brand-primary" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="text-xs text-muted font-mono select-none">
          {title}
        </span>
      </div>

      {/* Terminal content */}
      <div className="p-6 space-y-4">{children}</div>
    </div>
  );
};

export default TerminalWindow;
