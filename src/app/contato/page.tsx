import type { Metadata } from "next";
import { profile, ui } from "@/data";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: `${ui.pages.contato.title.pt} | ${profile.name}`,
  description: ui.pages.contato.lead.pt,
};

export default function Page() {
  return (
    <main>
      <PageHeader page="contato" />
      <section className="grid gap-20 px-gutter pb-section md:grid-cols-12 md:gap-5">
        <div className="md:col-span-7">
          <ContactForm />
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <ContactInfo />
        </div>
      </section>
    </main>
  );
}
