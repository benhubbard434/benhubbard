import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ContactForm from "./ContactForm";

export const metadata: Metadata = pageMetadata({
  title: "Say hello",
  description:
    "Get in touch about speaking opportunities, collaborations, AI consultancy or generally working together.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main
      data-full-bleed
      className="flex-1 flex items-center justify-center min-h-screen px-4 pb-24"
      style={{
        background:
          "linear-gradient(135deg, var(--color-blue) 0%, var(--color-tomato-jam) 100%)",
      }}
    >
      <ContactForm />
    </main>
  );
}
