import React from "react";

const DashBoardForm = ({ nominations }) => {
  return (
    <div className="grid gap-6">
      {nominations.map((nom) => (
        <div
          key={nom.id}
          className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-lg"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-xl font-semibold text-indigo-400">
                {nom.toName}
              </h2>
              <p className="text-sm text-zinc-500">
                Nominated by{" "}
                <span className="text-zinc-300">{nom.fromName}</span>
              </p>
            </div>
            <div className="text-right">
              <span className="inline-block px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full text-xs font-medium mb-2">
                {nom.category}
              </span>
              <p className="text-amber-400 text-sm tracking-widest">
                {"★".repeat(nom.rating)}
              </p>
            </div>
          </div>

          <div className="space-y-3 mt-4">
            <div>
              <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">
                Achievements
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed">
                {nom.achievements}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">
                Team Impact
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed">
                {nom.impact}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashBoardForm;
