import { useState, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import emailjs from "@emailjs/browser";
import { createClient } from "@supabase/supabase-js";
import { CheckCircle2, Gift, Loader2 } from "lucide-react";

// Copy these two values from your admissions form (same EmailJS account).
const EMAILJS_SERVICE_ID = "service_08elaj3";
const EMAILJS_PUBLIC_KEY = "user_QBs08JbvqdXivIagZeWFH";
const EMAILJS_TEMPLATE_ID = "template_bt4jm5e";

// Lovable Cloud database where coupon claims are saved (public key, safe in browser code).
const couponDb = createClient(
  "https://c--4fa54973-bf1c-4b8f-95a1-0801be08835c-prod.lovable.cloud",
  "sb_publishable_hgnkssUqReajmygOc-iIrA_ekFGMJMu",
  { auth: { persistSession: false, autoRefreshToken: false, storageKey: "kairalee-coupon-db" } },
);

type Form = { name: string; phone: string; email: string; studentId: string };
const empty: Form = { name: "", phone: "", email: "", studentId: "" };

function validate(f: Form) {
  const e: Partial<Record<keyof Form, string>> = {};
  if (f.name.trim().length < 2 || f.name.length > 100) e.name = "Please enter your full name";
  if (!/^(\+91[\s-]?)?[6-9]\d{9}$/.test(f.phone.replace(/\s/g, ""))) e.phone = "Enter a valid 10-digit mobile number";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()) || f.email.length > 255) e.email = "Enter a valid email address";
  if (f.studentId.trim().length < 2 || f.studentId.length > 50) e.studentId = "Enter your student ID";
  return e;
}

export default function KairaleeCoupon() {
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error" | "save-error">("idle");

  const set = (k: keyof Form) => (ev: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [k]: ev.target.value });

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate(form);
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    let emailSent = false;
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { to_name: form.email.trim() },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      emailSent = true;
      const { error: dbError } = await couponDb.from("kairalee_coupons").insert({
        name: form.name.trim(),
        phone: form.phone.replace(/\s/g, ""),
        email: form.email.trim(),
        student_id: form.studentId.trim(),
      });
      if (dbError) throw dbError;
      setStatus("done");
      setForm(empty);
    } catch (err) {
      console.error(emailSent ? "Coupon claim saving failed" : "Coupon email failed", err);
      setStatus(emailSent ? "save-error" : "error");
    }
  }

  const field = (k: keyof Form, label: string, type: string, auto: string, placeholder: string) => (
    <div>
      <label htmlFor={k} className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
      <input
        id={k} type={type} autoComplete={auto} placeholder={placeholder} value={form[k]} onChange={set(k)}
        className="w-full h-11 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
      />
      {errors[k] && <p className="mt-1 text-xs text-destructive">{errors[k]}</p>}
    </div>
  );

  return (
    <>
      <Helmet>
        <title>Kairalee Nikethan Student Coupon | OGIFT Bangalore</title>
        <meta name="description" content="Kairalee Nikethan College students can claim their exclusive OGIFT fashion course coupon here." />
        <meta name="robots" content="noindex" />
      </Helmet>
      <main className="min-h-screen pt-28 pb-16 px-4 bg-gradient-to-b from-primary/5 to-background">
        <div className="mx-auto w-full max-w-lg">
          <div className="text-center mb-8">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
              <Gift className="h-7 w-7" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Kairalee Nikethan College only</p>
            <h1 className="mt-2 text-3xl md:text-4xl font-bold text-foreground">Claim your gift coupon</h1>
            <p className="mt-3 text-muted-foreground">Fill in your details and we'll email your coupon to you.</p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-lg">
            {status === "done" || status === "save-error" ? (
              <div className="text-center py-6">
                <CheckCircle2 className="mx-auto h-12 w-12 text-primary mb-4" />
                <p className="text-lg font-semibold text-foreground">
                  Thanks for claiming the coupon. Check your email to download the coupon
                </p>
                {status === "save-error" && (
                  <p role="alert" className="mt-3 text-sm text-destructive">Your coupon email was sent, but we could not save your details. Please contact OGIFT; do not submit again.</p>
                )}
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                {field("name", "Full name", "text", "name", "Your name")}
                {field("phone", "Phone number", "tel", "tel", "98765 43210")}
                {field("email", "Email address", "email", "email", "you@example.com")}
                {field("studentId", "Student ID", "text", "off", "Your college student ID")}
                {status === "error" && (
                  <p className="text-sm text-destructive">Something went wrong sending your coupon. Please try again.</p>
                )}
                <button
                  type="submit" disabled={status === "sending"}
                  className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 disabled:opacity-60"
                >
                  {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
                  {status === "sending" ? "Sending..." : "Claim coupon"}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
