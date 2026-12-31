"use client";

import { startTransition, useActionState } from "react";
import { sendMessage, type SendState } from "./actions";

const initial: SendState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);

  if (state.status === "sent") {
    return (
      <div className="sent" role="status">
        <p className="sent-title">Got it, thank you!</p>
        <p>I’ll read it soon.</p>
      </div>
    );
  }

  return (
    <form
      className="form"
      action={action}
      onSubmit={(event) => {
        // Submitting by hand keeps what was typed if sending fails.
        event.preventDefault();
        if (pending) return;
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      }}
    >
      <fieldset className="reasons">
        <legend className="visually-hidden">What’s this about?</legend>
        <label className="reason">
          <input type="radio" name="reason" value="project" defaultChecked />
          I have a community project
        </label>
        <label className="reason">
          <input type="radio" name="reason" value="hi" />I just want to say hi
        </label>
      </fieldset>
      <div className="field-row">
        <label className="field">
          Your name
          <input name="name" autoComplete="name" maxLength={100} required />
        </label>
        <label className="field">
          Your email
          <input name="email" type="email" autoComplete="email" maxLength={254} required />
        </label>
      </div>
      <label className="field">
        A short note
        <textarea
          name="note"
          maxLength={5000}
          placeholder="What are you working on, and who does it help?"
          required
        />
      </label>
      <label className="visually-hidden" aria-hidden="true">
        Leave this empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="send">
        <button className="button" type="submit" aria-disabled={pending}>
          {pending ? "Sending…" : "Send to Nam →"}
        </button>
        <p role="status">
          {state.status === "failed"
            ? "That didn’t send. Your note is still here, so please try again in a minute."
            : state.status === "invalid"
              ? "Please check your name, email and note, then send it again."
              : "I read every one of these, by the way."}
        </p>
      </div>
    </form>
  );
}
