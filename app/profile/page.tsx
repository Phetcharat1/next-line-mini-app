"use client";
import { useEffect } from "react";
import { useLineSession } from "@/lib/use-line-session";

export default function Profile() {
  const { errorMessage, logout, status, profile } = useLineSession({});

  useEffect(() => {
    if (status === "loggedOut" || status === "unconfigured") {
      window.location.replace("/login");
    }
  }, [status]);

  if (status === "loading") {
    return <div className="flex justify-center items-center h-screen">
      <p className="text-2xl font-semibold tracking-tight">Loading...</p>
    </div>;
  }

  if (status === "loggedOut" || status === "unconfigured") {
    return <div className="flex justify-center items-center h-screen">
      <p className="text-2xl font-semibold tracking-tight">Redirecting to login...</p>
    </div>;
  }

  if (status === "error") {
    return <div className="flex flex-col justify-center items-center gap-4 h-screen">
      <p className="text-xl font-semibold">Unable to load LINE profile</p>
      <p className="text-sm text-red-600" role="alert">
        {errorMessage || "Please check your LINE LIFF configuration."}
      </p>
    </div>;
  }

  if (!profile) {
    return <div className="flex justify-center items-center h-screen">
      <p className="text-2xl font-semibold tracking-tight">No profile found</p>
    </div>
  }
  return <>
  <div className="flex flex-col justify-center items-center">
    <p className="text-2xl font-semibold tracking-tight">{profile.displayName}</p>
    <p className="text-2xl font-semibold tracking-tight">{profile.userId}</p>
    <img src={profile.pictureUrl} alt={profile.displayName} width={100} height={100} />
    <p className="text-2xl font-semibold tracking-tight">{profile.statusMessage}</p>
  </div>

  <div className="flex justify-center items-center">
    <button className="inline-flex h-12 items-center justify-center rounded-full bg-[#06C755] px-5 text-base font-semibold text-white hover:bg-[#05B34C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06C755]" type="button" onClick={() => logout("/")}>Logout</button>
  </div>
  </>
}  