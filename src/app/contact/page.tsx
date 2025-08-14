"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin } from "lucide-react";

const ContactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

type ContactValues = z.infer<typeof ContactSchema>;

const contactContent = {
  heading: "Get in Touch",
  description:
    "We’re ready to collaborate on your next project. Reach out to discuss your needs or request a proposal.",
  contactDetails: {
    phone: "+27 11 123 4567",
    email: "info@smayinvestments.co.za",
    address: "123 Engineering Way, Johannesburg, South Africa",
  },
  formFields: ["Name", "Email", "Message"],
};

export default function ContactPage() {
  const form = useForm<ContactValues>({ resolver: zodResolver(ContactSchema) });

  function onSubmit(values: ContactValues) {
    console.log(values);
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--brand-navy)]">{contactContent.heading}</h1>
      <p className="mt-2 text-lg text-[var(--brand-charcoal)]/80 max-w-3xl">{contactContent.description}</p>

      <div className="mt-10 grid gap-10 md:grid-cols-3">
        <form className="md:col-span-2 grid gap-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="name">Name</label>
            <Input id="name" {...form.register("name")} />
            {form.formState.errors.name && (
              <p className="mt-1 text-sm text-red-600">{form.formState.errors.name.message}</p>
            )}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="email">Email</label>
            <Input id="email" type="email" {...form.register("email")} />
            {form.formState.errors.email && (
              <p className="mt-1 text-sm text-red-600">{form.formState.errors.email.message}</p>
            )}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="message">Message</label>
            <Textarea id="message" rows={6} {...form.register("message")} />
            {form.formState.errors.message && (
              <p className="mt-1 text-sm text-red-600">{form.formState.errors.message.message}</p>
            )}
          </div>
          <div>
            <Button type="submit" variant="gold">Send message</Button>
          </div>
        </form>

        <aside className="rounded-lg border bg-[color:rgba(11,31,58,0.05)] p-6">
          <h2 className="text-lg font-semibold text-[var(--brand-navy)]">Contact Details</h2>
          <ul className="mt-4 space-y-4 text-sm text-[var(--brand-charcoal)]/80">
            <li className="flex items-start gap-3"><Phone className="h-4 w-4 text-[var(--brand-navy)] mt-0.5" /><span>{contactContent.contactDetails.phone}</span></li>
            <li className="flex items-start gap-3"><Mail className="h-4 w-4 text-[var(--brand-navy)] mt-0.5" /><span>{contactContent.contactDetails.email}</span></li>
            <li className="flex items-start gap-3"><MapPin className="h-4 w-4 text-[var(--brand-navy)] mt-0.5" /><span>{contactContent.contactDetails.address}</span></li>
          </ul>
        </aside>
      </div>
    </div>
  );
}


