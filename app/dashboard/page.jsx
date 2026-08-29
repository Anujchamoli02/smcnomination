import React from "react";
import Link from "next/link";
import DashBoardForm from "../components/DashBoardForm";
import { getAllNomination } from "../actions/nomination";
import LogoutButton from "../components/LogoutButton";

export const dynamic = "force-dynamic";

export default async function NominationsPage() {
  const nominations = await getAllNomination();
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8 border-b border-zinc-800 pb-4">
          <h1 className="text-3xl font-bold text-white">🏆 All Nominations</h1>
          <div className="flex gap-4">
            {/* <Link
              href="/"
              className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm transition border border-zinc-700"
            >
              Back to Voting
            </Link> */}
            <LogoutButton />
          </div>
        </div>

        {nominations.length === 0 ? (
          <p className="text-zinc-500 text-center py-10 bg-zinc-900 rounded-xl border border-zinc-800">
            No nominations yet. Be the first to vote!
          </p>
        ) : (
          <DashBoardForm nominations={nominations} />
        )}
      </div>
    </div>
  );
}
