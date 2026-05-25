"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CalendlyEmbed } from "@/components/shared/CalendlyEmbed";
import { Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { CONTACT } from "@/lib/contact";
import { useState } from "react";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  destination: z.string().min(1, "Please select a destination"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactForm = z.infer<typeof schema>;

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: ContactForm) {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="bg-cream pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h1 className="font-serif text-4xl md:text-5xl">Contact Us</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate">
          Have a question or ready to start planning? We&apos;d love to hear from you.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 rounded-xl bg-white p-8 shadow-sm">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" {...register("name")} className="mt-1" />
                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" {...register("email")} className="mt-1" />
                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
              </div>
              <div>
                <Label htmlFor="phone">Phone (optional)</Label>
                <Input id="phone" {...register("phone")} className="mt-1" />
              </div>
              <div>
                <Label>Destination Interest</Label>
                <Select onValueChange={(v) => setValue("destination", v)}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select destination" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="nepal">Nepal</SelectItem>
                    <SelectItem value="bhutan">Bhutan</SelectItem>
                    <SelectItem value="not-sure">Not sure</SelectItem>
                  </SelectContent>
                </Select>
                {errors.destination && <p className="mt-1 text-sm text-red-600">{errors.destination.message}</p>}
              </div>
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" {...register("message")} className="mt-1" rows={5} />
                {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
              </div>
              <Button type="submit" variant="earth" disabled={status === "loading"}>
                {status === "loading" ? "Sending..." : "Send Message"}
              </Button>
              {status === "success" && (
                <p className="text-sm text-forest">Thank you! We&apos;ll reply within 24 hours.</p>
              )}
              {status === "error" && (
                <p className="text-sm text-red-600">Something went wrong. Please try again.</p>
              )}
            </form>
          </div>

          <div className="space-y-8">
            <div className="rounded-xl bg-white p-8 shadow-sm">
              <h2 className="font-serif text-xl">Get in Touch</h2>
              <ul className="mt-6 space-y-4">
                <li className="flex items-center gap-3 text-slate">
                  <Mail className="h-5 w-5 text-forest" />
                  <a href={`mailto:${CONTACT.email}`} className="hover:text-forest">{CONTACT.email}</a>
                </li>
                <li className="flex items-center gap-3 text-slate">
                  <Phone className="h-5 w-5 text-forest" />
                  <a href={CONTACT.phoneHref} className="hover:text-forest">{CONTACT.phone}</a>
                </li>
                <li className="flex items-center gap-3 text-slate">
                  <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-forest">
                    <Instagram className="h-5 w-5 text-forest" />
                    @kai.mai12
                  </a>
                </li>
                <li className="flex items-center gap-3 text-slate">
                  <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-forest">
                    <Linkedin className="h-5 w-5 text-forest" />
                    LinkedIn
                  </a>
                </li>
              </ul>
              <p className="mt-6 text-sm text-slate">We reply within 24 hours.</p>
            </div>

            <div className="rounded-xl bg-white p-4 shadow-sm">
              <h2 className="mb-4 px-4 font-serif text-xl">Book a Free Consultation</h2>
              <CalendlyEmbed />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
