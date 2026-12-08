"use client";

import { addNewResource } from "@/lib/actions";
import Link from "next/link";
import { useActionState, useState } from "react";

export default function AddNewResource() {
  const [category, setCategory] = useState("");
  const [state, formAction, isPending] = useActionState(addNewResource, {
    message: null,
    values: {},
  });

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
      <Link
        href="/resources"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Back to resources
      </Link>

      <div className="mt-6">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Add a Resource
        </h1>
        <p className="mt-2 text-slate-400">
          Save a useful resource to your developer library.
        </p>
      </div>

      <form
        key={state.values?.category || "initial"}
        action={formAction}
        className="mt-8 space-y-6 rounded-lg border border-slate-800 bg-slate-900/60 p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-slate-200"
            >
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              required
              defaultValue={state.values?.title || ""}
              placeholder="e.g., React Documentation"
              className="mt-2 block w-full rounded-md border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-slate-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="url"
              className="block text-sm font-medium text-slate-200"
            >
              URL
            </label>
            <input
              type="url"
              id="url"
              name="url"
              required
              defaultValue={state.values?.url || ""}
              placeholder="https://react.dev"
              className="mt-2 block w-full rounded-md border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-slate-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="domain"
              className="block text-sm font-medium text-slate-200"
            >
              Domain
            </label>
            <input
              type="text"
              id="domain"
              name="domain"
              required
              defaultValue={state.values?.domain || ""}
              placeholder="e.g., react.dev"
              className="mt-2 block w-full rounded-md border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-slate-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="category"
              className="block text-sm font-medium text-slate-200"
            >
              Category
            </label>
            <select
              id="category"
              name="category"
              value={category || state.values?.category || ""}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="mt-2 block w-full rounded-md border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white transition-colors focus:border-slate-600 focus:outline-none"
            >
              <option value="" disabled>
                Select a category
              </option>
              <option value="JavaScript">JavaScript</option>
              <option value="React">React</option>
              <option value="Next.js">Next.js</option>
              <option value="CSS">CSS</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-slate-200"
          >
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            required
            defaultValue={state.values?.description || ""}
            placeholder="Write a brief summary of what makes this resource useful..."
            className="mt-2 block w-full rounded-md border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-slate-600 focus:outline-none"
          />
        </div>

        {state.message && (
          <p role="alert" className="text-red-500">
            {state.message}
          </p>
        )}

        <div className="flex items-center justify-end gap-3 border-t border-slate-800 pt-6">
          <Link
            href="/resources"
            className="rounded-md border border-slate-800 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-white"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={isPending}
            className="rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-950 shadow-sm transition-colors hover:bg-slate-200"
          >
            {isPending ? "Saving..." : "Save Resource"}
          </button>
        </div>
      </form>
    </section>
  );
}
