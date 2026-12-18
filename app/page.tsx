"use client";

import { useEffect } from "react";
import { useLineSession } from "@/lib/use-line-session";

export default function Home() {
  const { errorMessage, status } = useLineSession({});

  useEffect(() => {
    if (status === "loggedIn") {
      window.location.replace("/profile");
    } else if (status === "loggedOut") {
      window.location.replace("/login");
    }
  }, [status]);

  if (status === "error" || status === "unconfigured") {
    return (
      <div className="flex flex-col justify-center items-center gap-4 h-screen">
        <p className="text-xl font-semibold">Unable to initialize LINE login</p>
        <p className="text-sm text-red-600" role="alert">
          {errorMessage || "Please check your LINE LIFF configuration."}
        </p>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <p className="text-2xl font-semibold tracking-tight">
        Checking LINE login...
      </p>
    </div>
  );
}
