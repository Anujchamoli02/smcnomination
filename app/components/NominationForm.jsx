import React, { useState } from "react";
import { submitNomination } from "../actions/nomination";
import { categories } from "../helpers/constants";

const NominationForm = ({ formData, setFormData, setSubmitted }) => {
  const [loading, setLoading] = useState(false);

  const isFormValid =
    formData.from.trim() !== "" &&
    formData.to.trim() !== "" &&
    formData.category.trim() !== "" &&
    formData.achievements.trim() !== "" &&
    formData.impact.trim() !== "" &&
    formData.rating.trim() !== "";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await submitNomination(formData);
    setLoading(false);
    if (result.success) {
      setSubmitted(true);
    } else {
      alert("Failed to save to database. Please try again.");
    }
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
      <div className="mb-6 pb-6 border-b border-zinc-800">
        <h2 className="text-xl font-bold text-white tracking-tight">
          Vote for Employee of the Month
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          Recognize a colleague who went above and beyond this month. Please
          complete all fields below.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Participant Inputs: From & To */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="from"
              className="block text-sm font-medium text-zinc-300 mb-1.5"
            >
              From (Your Name) <span className="text-rose-400">*</span>
            </label>
            <input
              id="from"
              name="from"
              type="text"
              value={formData.from}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full px-4 py-2.5 rounded-lg bg-zinc-800/80 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label
              htmlFor="to"
              className="block text-sm font-medium text-zinc-300 mb-1.5"
            >
              To (Nominee&apos;s Name) <span className="text-rose-400">*</span>
            </label>
            <input
              id="to"
              name="to"
              type="text"
              value={formData.to}
              onChange={handleChange}
              placeholder="Who do you want to select?"
              className="w-full px-4 py-2.5 rounded-lg bg-zinc-800/80 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>
        </div>

        {/* Question 1: Nomination Category */}
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-zinc-300 mb-1.5"
          >
            1. Which core quality or value did they demonstrate best?{" "}
            <span className="text-rose-400">*</span>
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg bg-zinc-800/80 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition cursor-pointer"
          >
            <option value="" disabled>
              -- Select a recognition category --
            </option>
            {categories.map((cat) => (
              <option
                key={cat}
                value={cat}
                className="bg-zinc-900 text-zinc-100"
              >
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Question 2: Achievements / Contribution */}
        <div>
          <label
            htmlFor="achievements"
            className="block text-sm font-medium text-zinc-300 mb-1.5"
          >
            2. What standout achievement or contribution did they accomplish
            this month? <span className="text-rose-400">*</span>
          </label>
          <textarea
            id="achievements"
            name="achievements"
            rows={3}
            value={formData.achievements}
            onChange={handleChange}
            placeholder="Describe the specific projects, tasks, or helpful actions they took..."
            className="w-full px-4 py-2.5 rounded-lg bg-zinc-800/80 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
          />
        </div>

        {/* Question 3: Team Impact */}
        <div>
          <label
            htmlFor="impact"
            className="block text-sm font-medium text-zinc-300 mb-1.5"
          >
            3. How did their contribution positively impact the team or company?{" "}
            <span className="text-rose-400">*</span>
          </label>
          <textarea
            id="impact"
            name="impact"
            rows={3}
            value={formData.impact}
            onChange={handleChange}
            placeholder="e.g., Improved efficiency, supported teammates, met a tight deadline, boosted morale..."
            className="w-full px-4 py-2.5 rounded-lg bg-zinc-800/80 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
          />
        </div>

        {/* Question 4: Overall Rating */}
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            4. Rate their overall performance & dedication this month (1 - 5):{" "}
            <span className="text-rose-400">*</span>
          </label>
          <div className="grid grid-cols-5 gap-2">
            {["1", "2", "3", "4", "5"].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() =>
                  setFormData((prev) => ({ ...prev, rating: star }))
                }
                className={`py-2 px-3 rounded-lg border text-sm font-medium transition cursor-pointer flex flex-col items-center justify-center ${
                  formData.rating === star
                    ? "bg-indigo-600/20 border-indigo-500 text-indigo-300 ring-2 ring-indigo-500/50"
                    : "bg-zinc-800/50 border-zinc-700 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                }`}
              >
                <span className="text-base text-amber-400">★</span>
                <span>
                  {star}{" "}
                  {star === "5"
                    ? "(Exceptional)"
                    : star === "1"
                      ? "(Good)"
                      : ""}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button & Helper */}
        <div className="pt-4 border-t border-zinc-800">
          <button
            type="submit"
            disabled={!isFormValid || loading}
            className={`w-full py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-200 shadow-lg ${
              isFormValid && !loading
                ? "bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white cursor-pointer shadow-indigo-600/30"
                : "bg-zinc-800 text-zinc-500 border border-zinc-700/60 cursor-not-allowed opacity-60"
            }`}
          >
            {loading
              ? "Saving to Database..."
              : isFormValid
                ? "Submit Nomination"
                : "Fill All Fields to Submit"}
          </button>

          {!isFormValid && !loading && (
            <p className="text-xs text-zinc-500 text-center mt-2">
              * All fields including From, To, Category, Questions, and Rating
              must be completed.
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default NominationForm;
