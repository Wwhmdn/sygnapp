"use client";

import { useActionState } from "react";
import { addReview, type ReviewState } from "./actions";
import { SubmitButton } from "./SubmitButton";

export function ReviewForm({ slug }: { slug: string }) {
  const [state, formAction] = useActionState<ReviewState, FormData>(
    addReview.bind(null, slug),
    {},
  );
  const errors = state.errors ?? {};

  const describedBy = (field: keyof typeof errors) =>
    errors[field] ? `${field}-error` : undefined;

  return (
    <form
      action={formAction}
      className="max-w-xl space-y-4 rounded-2xl border border-orange-200 bg-white p-6"
    >
      <h3 className="text-lg font-bold uppercase tracking-wide text-orange-500">
        Noter ce cours
      </h3>

      <div className="space-y-1.5">
        <label htmlFor="author" className="block text-sm font-semibold text-neutral-700">
          Pseudo
        </label>
        <input
          id="author"
          name="author"
          required
          minLength={2}
          maxLength={30}
          defaultValue={state.values?.author}
          aria-invalid={errors.author ? true : undefined}
          aria-describedby={describedBy("author")}
          className="w-full rounded-xl border border-orange-200 bg-orange-50/40 px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        />
        {errors.author && (
          <p id="author-error" className="text-sm text-red-600">
            {errors.author[0]}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="rating" className="block text-sm font-semibold text-neutral-700">
          Note (1 à 5)
        </label>
        <input
          id="rating"
          name="rating"
          type="number"
          required
          min={1}
          max={5}
          step={1}
          defaultValue={state.values?.rating}
          aria-invalid={errors.rating ? true : undefined}
          aria-describedby={describedBy("rating")}
          className="w-24 rounded-xl border border-orange-200 bg-orange-50/40 px-3.5 py-2 text-sm text-neutral-900 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        />
        {errors.rating && (
          <p id="rating-error" className="text-sm text-red-600">
            {errors.rating[0]}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="comment" className="block text-sm font-semibold text-neutral-700">
          Commentaire
        </label>
        <textarea
          id="comment"
          name="comment"
          required
          minLength={10}
          maxLength={500}
          rows={4}
          defaultValue={state.values?.comment}
          aria-invalid={errors.comment ? true : undefined}
          aria-describedby={describedBy("comment")}
          className="w-full rounded-xl border border-orange-200 bg-orange-50/40 px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        />
        {errors.comment && (
          <p id="comment-error" className="text-sm text-red-600">
            {errors.comment[0]}
          </p>
        )}
      </div>

      <SubmitButton />

      {state.message && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {state.message}
        </p>
      )}
      {state.ok && (
        <p
          role="status"
          className="rounded-xl bg-orange-100 px-3 py-2 text-sm font-medium text-orange-700"
        >
          Merci d&apos;avoir donné votre avis !
        </p>
      )}
    </form>
  );
}