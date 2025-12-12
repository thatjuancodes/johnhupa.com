import { useState, type FormEvent } from "react";
import { Button } from "./button";
import { Input } from "./input";
import { Textarea } from "./textarea";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitted");
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit} aria-label="Contact John Hupa">
      <div className="space-y-2">
        <label className="text-sm font-medium text-cream" htmlFor="name">
          Name
        </label>
        <Input id="name" name="name" required placeholder="Your name" />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-cream" htmlFor="email">
          Email
        </label>
        <Input id="email" name="email" required type="email" placeholder="you@email.com" />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-cream" htmlFor="message">
          Project notes
        </label>
        <Textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="Tell me about the story you want to tell."
        />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit">Send message</Button>
        <Button asChild variant="outline">
          <a href="https://calendly.com/john-hupa/intro">Schedule a call</a>
        </Button>
      </div>
      {status === "submitted" && (
        <p className="rounded-lg border border-terra/40 bg-terra/10 px-3 py-2 text-sm text-terra">
          Thanks for reaching out. This demo form does not send data, but John will be in touch soon.
        </p>
      )}
    </form>
  );
}
