"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import Image from "next/image";
import TerminalWindow from "./TerminalWindow";

interface FormInputs {
  password: string;
}

type State = "idle" | "error" | "success";

const CaptchaTerminal = () => {
  const { register, handleSubmit, reset, watch } = useForm<FormInputs>({
    defaultValues: { password: "" },
  });
  const password = watch("password");
  const [lastPassword, setLastPassword] = useState<string | null>(null);
  const [state, setState] = useState<State>("idle");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { ref, ...rest } = register("password");

  useEffect(() => {
    inputRef.current?.focus();
  }, [state]);

  const onSubmit = (data: FormInputs) => {
    if (lastPassword !== null && data.password === lastPassword) {
      // Two consecutive identical entries → success
      setState("success");
    } else {
      // First entry or mismatch → show error, store this password
      setLastPassword(data.password);
      setState("error");
    }
    reset();
  };

  const handleReset = () => {
    setLastPassword(null);
    setState("idle");
    reset();
  };

  return (
    <div className="space-y-8">
    <TerminalWindow title="verify-human.sh">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
        {/* Terminal prompt */}
        <div className="text-xs font-mono text-muted">
          $ ./verify-human.sh
        </div>

        {/* Input row / Success row — same height, toggled via visibility */}
        <div className="flex items-center gap-2">
          <span className={`text-brand-primary font-mono text-sm ${state === "success" ? "invisible" : ""}`}>$</span>
          {state !== "success" ? (
            <input
              type="password"
              data-testid="password-input"
              placeholder="••••••••"
              autoFocus
              className="flex-1 bg-transparent border-0 focus:outline-none text-white placeholder-muted/50 font-mono text-sm"
              ref={(e) => {
                ref(e);
                inputRef.current = e;
              }}
              {...rest}
            />
          ) : (
            <div className="flex-1 text-green-500 text-sm font-mono" data-testid="success-message">
              &gt;_ Human confirmed.
            </div>
          )}
        </div>

        {/* Error / subtitle row — same slot, toggled via visibility */}
        <div className="text-sm font-mono h-5">
          {state === "error" && (
            <span className="text-red-500" data-testid="error-message">
              &gt;_ error
            </span>
          )}
          {state === "success" && (
            <span className="text-muted/70 text-xs">
              Only a human would enter the same password twice.
            </span>
          )}
        </div>

        {/* Button */}
        <div className="pt-2">
          {state === "success" ? (
            <button
              type="button"
              data-testid="try-again"
              onClick={handleReset}
              className="px-4 py-2 bg-brand-primary hover:bg-opacity-80 text-white font-mono text-sm font-semibold rounded transition-opacity"
            >
              Reset
            </button>
          ) : (
            <button
              type="submit"
              data-testid="start-verification"
              disabled={!password}
              className="px-4 py-2 bg-brand-primary hover:bg-opacity-80 disabled:opacity-50 disabled:cursor-not-allowed text-white font-mono text-sm font-semibold rounded transition-opacity"
            >
              Submit
            </button>
          )}
        </div>
      </form>
    </TerminalWindow>

    {state === "success" && (
      <div className="flex justify-center animate-[fadeIn_0.5s_ease-in-out]">
        <Image
          src="/meme.webp"
          alt="Gotcha!"
          width={400}
          height={400}
          className="rounded-lg"
          unoptimized
        />
      </div>
    )}
    </div>
  );
};

export default CaptchaTerminal;
