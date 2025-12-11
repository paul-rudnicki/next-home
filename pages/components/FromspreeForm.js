import React from "react";
import { useForm, ValidationError } from "@formspree/react";
import Input from "./Input";

export default function FormSpreeForm({ formId }) {
  const [state, handleSubmit] = useForm(formId);
  if (state.succeeded) {
    return <p className="max-w-5xl mx-auto my-10">Thanks for joining!</p>;
  }
  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-5xl mx-auto my-10 flex flex-col gap-4 items-start"
    >
      <label htmlFor="email">Email Address</label>
      <Input
        id="email"
        type="email"
        name="email"
        className="border-2 border-slate-400 p-1 hover:border-slate-600"
      />
      <ValidationError prefix="Email" field="email" errors={state.errors} />
      <textarea
        className="border-2 border-slate-400 p-1 hover:border-slate-600"
        id="message"
        name="message"
      />
      <ValidationError prefix="Message" field="message" errors={state.errors} />
      <button
        className="border-2 border-slate-300 p-5 block bg-pink-600 text-white hover:border-pink-600 hover:bg-slate-50 hover:text-pink-600 transition duration-300"
        type="submit"
        disabled={state.submitting}
      >
        Submit
      </button>
    </form>
  );
}
