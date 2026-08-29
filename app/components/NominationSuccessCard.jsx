import React from "react";

const NominationSuccessCard = ({ formData, handleReset }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 sm:p-10 text-center shadow-2xl">
      <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-3xl mb-4">
        ✓
      </div>
      <h2 className="text-2xl font-bold text-white mb-2">Vote Submitted!</h2>
      <p className="text-zinc-400 text-sm max-w-md mx-auto mb-6">
        Thank you,{" "}
        <span className="text-white font-semibold">{formData.from}</span>! Your
        nomination for{" "}
        <span className="text-indigo-400 font-semibold">{formData.to}</span> as
        Employee of the Month has been recorded.
      </p>

      <div className="bg-zinc-950/60 rounded-xl p-4 border border-zinc-800 text-left text-xs space-y-2 mb-6 max-w-md mx-auto">
        <div className="flex justify-between">
          <span className="text-zinc-500">Nominee:</span>
          <span className="text-zinc-200 font-medium">{formData.to}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-500">Category:</span>
          <span className="text-zinc-200 font-medium">{formData.category}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-500">Performance Rating:</span>
          <span className="text-amber-400 font-medium">
            {"★".repeat(Number(formData.rating))}
          </span>
        </div>
      </div>

      <button
        onClick={handleReset}
        className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition cursor-pointer shadow-lg shadow-indigo-600/30"
      >
        Submit Another Nomination
      </button>
    </div>
  );
};

export default NominationSuccessCard;
