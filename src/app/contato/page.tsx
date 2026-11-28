import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { PageHeader } from "@/components/layout/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("contato");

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
