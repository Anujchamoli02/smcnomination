"use client";

import { useState } from "react";
import NominationForm from "./components/NominationForm";
import MainPageForm from "./components/NominationForm";
import NominationSuccessCard from "./components/NominationSuccessCard";
import { useRouter } from "next/navigation";

const DashboardPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    from: "",
    to: "",
    category: "",
    achievements: "",
    impact: "",
    rating: "5",
  });
  const [submitted, setSubmitted] = useState(false);
  const handleReset = () => {
    setFormData({
      from: "",
      to: "",
      category: "",
      achievements: "",
      impact: "",
      rating: "5",
    });
    setSubmitted(false);
  };
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <div>
        <header className="border-b border-zinc-800/80 bg-zinc-900/60 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-xl">
              🏆
            </div>
            <div>
              <h1 className="text-base font-semibold text-white leading-none">
                Employee of the Month
              </h1>
              <p className="text-xs text-zinc-400 mt-1">
                Monthly Recognition & Voting Portal
              </p>
            </div>
          </div>

          <button
            onClick={() => router.push("/login")}
            className="text-xs font-medium px-3.5 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors cursor-pointer border border-zinc-700"
          >
            Admin Login
          </button>
        </header>

        <main className="flex-1 max-w-3xl w-full mx-auto p-4 sm:p-6 md:p-8">
          {submitted ? (
            <NominationSuccessCard
              formData={formData}
              handleReset={handleReset}
            />
          ) : (
            <NominationForm
              formData={formData}
              setFormData={setFormData}
              setSubmitted={setSubmitted}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
