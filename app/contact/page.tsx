import ContactForm from "./ContactForm";

type Props = {
  /** `?topic=` pre-selects a topic, so the home page's offers land on theirs. */
  searchParams: Promise<{ topic?: string | string[] }>;
};

export default async function ContactPage({ searchParams }: Props) {
  const { topic } = await searchParams;
  const initialTopic = (Array.isArray(topic) ? topic[0] : topic) ?? "";

  return (
    <main
      data-full-bleed
      className="flex-1 flex items-center justify-center min-h-screen px-4 pb-24"
      style={{
        background:
          "linear-gradient(135deg, var(--color-blue) 0%, var(--color-tomato-jam) 100%)",
      }}
    >
      <ContactForm initialTopic={initialTopic} />
    </main>
  );
}
