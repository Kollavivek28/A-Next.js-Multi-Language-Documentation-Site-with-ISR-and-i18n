"use client";

import { useState } from "react";

export default function FeedbackWidget() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      data-testid="feedback-widget"
      className="mt-10 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
        Was this page helpful?
      </h3>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Share feedback to help improve the docs.
      </p>
      <textarea
        data-testid="feedback-input"
        className="mt-3 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 shadow-sm focus:border-zinc-300 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
        rows={3}
        placeholder="Tell us what could be better..."
        aria-label="Feedback"
        required
      />
      <button
        type="submit"
        data-testid="feedback-submit"
        className="mt-3 rounded-md bg-zinc-900 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-800"
      >
        {submitted ? "Thanks for the feedback" : "Submit feedback"}
      </button>
      {submitted ? (
        <p
          data-testid="feedback-success-message"
          className="mt-3 text-sm text-emerald-600"
        >
          Thanks! Your feedback was submitted.
        </p>
      ) : null}
    </form>
  );
}
