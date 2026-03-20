"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

interface LoginResult {
  success: boolean;
}

interface FormInputs {
  password: string;
}

const PasswordInput = () => {
  const { register, handleSubmit, reset, watch } = useForm<FormInputs>({
    defaultValues: { password: "" },
  });
  const password = watch("password");
  const [attempt1, setAttempt1] = useState<string | null>(null);
  const [result, setResult] = useState<LoginResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [showError, setShowError] = useState(false);

  const onSubmit = (data: FormInputs) => {
    if (attempt1 === null) {
      setAttempt1(data.password);
      setShowError(true);
      reset();
    } else {
      setLoading(true);
      fetch("/api/human-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ attempt1, attempt2: data.password }),
      })
        .then((res) => res.json())
        .then((data: LoginResult) => {
          setResult(data);
          setShowError(!data.success);
          reset();
        })
        .finally(() => setLoading(false));
    }
  };

  const handleReset = () => {
    setAttempt1(null);
    setResult(null);
    setShowError(false);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-center gap-6 w-full max-w-sm">
      <p className="text-lg font-medium text-center">Enter your password</p>

      <input
        type="password"
        data-testid="password-input"
        placeholder="Type your password"
        className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-center bg-white dark:bg-zinc-900"
        {...register("password", { required: true })}
      />
      <button
        type="submit"
        data-testid="submit-attempt"
        disabled={!password.trim()}
        className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium disabled:bg-zinc-400 disabled:cursor-not-allowed"
      >
        Submit
      </button>

      {showError && !result?.success && (
        <p className="text-2xl font-bold text-red-600" data-testid="failure-message">
          Wrong credentials
        </p>
      )}

      {result?.success && (
        <div className="text-center space-y-2">
          <p className="text-2xl font-bold text-green-600" data-testid="success-message">
            Human confirmed.
          </p>
          <p className="text-zinc-500 dark:text-zinc-400">
            Only a human would enter the same password twice.
          </p>
        </div>
      )}

      {loading && <p className="text-zinc-400">Verifying...</p>}
    </form>
  );
};

export default PasswordInput;
