"use client";
import { useEffect } from "react";
import { useLineSession } from "@/lib/use-line-session";

export default function LoginPage() {
  const { errorMessage, login, status } = useLineSession({});

  useEffect(() => {
    if (status === "loggedIn") {
      window.location.replace("/profile");
    }
  }, [status]);

  return (
    <div className="flex flex-col justify-center items-center gap-4 h-screen">
      <button
        className="bg-[#06C755] text-white px-5 py-2 rounded-full disabled:opacity-50"
        type="button"
        disabled={status !== "loggedOut"}
        onClick={() => login("/profile")}
      >
        Log in with LINE
      </button>
      {status === "loading" ? <p>Checking LINE login...</p> : null}
      {status === "error" ? (
        <p className="text-sm text-red-600" role="alert">
          {errorMessage || "Unable to initialize LINE login."}
        </p>
      ) : null}
    </div>
  );
}