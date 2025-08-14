"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  message: z.string().min(10, "Please provide at least 10 characters"),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactSection() {
  const form = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  function onSubmit(values: ContactValues) {
    console.log("Form submitted:", values);
  }

  return (
    <section className="bg-white py-20 px-6" id="contact">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-2">
        <div>
          <h2 className="mb-4 text-3xl font-bold text-[var(--brand-navy)]">Get in Touch</h2>
          <p className="mb-6 text-[var(--brand-charcoal)]/80">
            We’d love to hear from you. Reach out to discuss your project or request a consultation.
          </p>
          <ul className="space-y-2 text-[var(--brand-charcoal)]/80">
            <li>
              <strong>Address:</strong> 17 Dayna Crescent, Gonubie, East London, Eastern Cape
            </li>
            <li>
              <strong>Phone:</strong> <a href="tel:+27828161359" className="underline-offset-2 hover:underline">+27 82 816 1359</a>
            </li>
            <li>
              <strong>Email:</strong> <a href="mailto:sunboy@smayinvestments.co.za" className="underline-offset-2 hover:underline">sunboy@smayinvestments.co.za</a>
            </li>
            <li>
              <strong>Admin:</strong> <a href="mailto:admin@smayinvestments.co.za" className="underline-offset-2 hover:underline">admin@smayinvestments.co.za</a>
            </li>
          </ul>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <div>
            <Label htmlFor="contact-name">Your Name</Label>
            <Input id="contact-name" {...form.register("name")} />
            {form.formState.errors.name && (
              <p className="mt-1 text-sm text-red-600">{form.formState.errors.name.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="contact-email">Your Email</Label>
            <Input id="contact-email" type="email" {...form.register("email")} />
            {form.formState.errors.email && (
              <p className="mt-1 text-sm text-red-600">{form.formState.errors.email.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="contact-message">Your Message</Label>
            <Textarea id="contact-message" rows={6} {...form.register("message")} />
            {form.formState.errors.message && (
              <p className="mt-1 text-sm text-red-600">{form.formState.errors.message.message}</p>
            )}
          </div>
          <div>
            <Button type="submit" variant="gold">Send Message</Button>
          </div>
        </form>
      </div>
    </section>
  );
}


