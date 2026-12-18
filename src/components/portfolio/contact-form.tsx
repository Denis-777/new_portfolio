import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

const initialForm = { name: "", email: "", type: "Laravel / React application", budget: "Let's discuss", message: "" };

async function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

export function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [copied, setCopied] = useState(false);

  const update = (field: keyof typeof initialForm, value: string) => {
    setCopied(false);
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const brief = [
      "NEW PROJECT ENQUIRY",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Project: ${form.type}`,
      `Budget: ${form.budget}`,
      "",
      form.message,
    ].join("\n");

    try {
      await copyText(brief);
      setCopied(true);
      toast.success("Project brief copied", { description: "Paste it into an email to polygraphia@i.ua." });
    } catch {
      toast.error("Could not copy automatically", { description: "Please select your project details and copy them manually." });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-5 sm:p-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="form-field">
          <span>Your name</span>
          <input required value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="Jane Smith" autoComplete="name" />
        </label>
        <label className="form-field">
          <span>Email address</span>
          <input required type="email" value={form.email} onChange={(event) => update("email", event.target.value)} placeholder="jane@company.com" autoComplete="email" />
        </label>
        <label className="form-field">
          <span>What do you need?</span>
          <select value={form.type} onChange={(event) => update("type", event.target.value)}>
            {['Laravel / React application', 'WordPress / WooCommerce website', 'Theme or plugin development', 'API integration', 'Figma / PSD to code', 'Something else'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="form-field">
          <span>Approximate budget</span>
          <select value={form.budget} onChange={(event) => update("budget", event.target.value)}>
            {["Let's discuss", "$500–$1,500", "$1,500–$5,000", "$5,000+", "Ongoing collaboration"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      <label className="form-field mt-5">
        <span>Tell me about the project</span>
        <textarea required rows={5} value={form.message} onChange={(event) => update("message", event.target.value)} placeholder="A few words about your goals, current setup and timeline…" />
      </label>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-5 text-muted-foreground">Demo mode: this copies your brief. Nothing is sent or stored.</p>
        <Button type="submit" size="lg" className="h-12 rounded-full px-6 font-semibold">
          {copied ? <Check /> : <Copy />}{copied ? "Brief copied" : "Copy project brief"}<ArrowUpRight />
        </Button>
      </div>
    </form>
  );
}
