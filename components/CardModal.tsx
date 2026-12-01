"use client";

import { CardInput } from "@/lib/types";
import { ChangeEvent, useEffect, useState } from "react";

import React from "react";

const emptyCard: CardInput = {
  title: "",
  description: "",
  priority: "medium",
  tag: "",
};

type CardModalProps = {
  heading: string;
  initialValues?: CardInput;
  onSave: (values: CardInput) => void;
  onDelete?: () => void;
  onClose: () => void;
};

function CardModal({
  heading,
  initialValues = emptyCard,
  onSave,
  onDelete,
  onClose,
}: CardModalProps) {
  const [values, setValues] = useState<CardInput>(initialValues);

  //function to handle changes for every field using it's name
  //"name" matches a key in CardInput,
  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center  bg-slate-900/40 p-4"
    >
      <form
        onClick={(event) => event.stopPropagation()}
        action="
        "
        className="w-full max-w-md bg-white rounded-2xl p-6 shadow-xl space-y-4"
      >
        <h2 className="text-xl font-semibold text-slate-800">{heading}</h2>

        <label className="block">
          <span className="text-sm font-medium text-slate-600">Title</span>
          <input
            name="title"
            value={values.title}
            onChange={handleChange}
            autoFocus
            required
            placeholder="e.g. Create a home page"
            className="mt-1 w-full resize-none rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-blue-500"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-600">
            Description
          </span>

          <textarea
            name="description"
            onChange={handleChange}
            rows={3}
            placeholder="A short note about the task"
            className="mt-1 w-full resize-none rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-blue-500"
          />
        </label>

        {/* Priority dropdown */}
        <div className="flex gap-3">
          <label className="block flex-1">
            <span className="text-sm font-medium text-slate-600">Priority</span>
            <select
              name="priority"
              value={values.priority}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none 
              focus:border-blue-500"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">Low</option>
            </select>
          </label>

          <label className="block flex-1">
            <span className="text-sm font-medium text-slate-600">Tag</span>
            <input name="tag" value={values.tag} onChange={handleChange} placeholder="e.g. Design"
            className="mt-1 w-full resize-none rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-blue-500"/>
          </label>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2 pt-2">
            {onDelete && (
                <button
                type="button"
                onClick={onDelete}
                className="rounded-lg px-5 py-2 text-rose-600 hover:bg-rose-50 text-sm font-medium">
                    Delete
                </button>
            )}

            <button type="button" onClick={onClose}
            className="ml-auto rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
                Cancel
            </button>

            <button type="submit" className="rounded-lg px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
                Save
            </button>
        </div>
      </form>
    </div>
  );
}

export default CardModal;
