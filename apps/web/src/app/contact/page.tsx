"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { siteConfig } from "@/lib/seo/metadata";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof schema>;

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 600));
    console.log("Contact:", data);
    reset();
    alert("Message sent! We'll reply within 24 hours.");
  };

  return (
    <Container narrow className="py-section-gap">
      <h1 className="font-display text-display-lg font-bold text-on-surface">
        Contact Us
      </h1>
      <p className="mt-stack-md font-sans text-body-lg text-on-surface-variant">
        Questions, events, or just want to say hello? We&apos;d love to hear from you.
      </p>

      <div className="mt-stack-lg grid gap-gutter md:grid-cols-2">
        <Card>
          <h2 className="font-display text-headline-sm text-on-surface">
            Visit
          </h2>
          <address className="mt-stack-md not-italic font-sans text-body-md text-on-surface-variant">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}, {siteConfig.address.region}{" "}
            {siteConfig.address.postalCode}
          </address>
          <p className="mt-stack-md font-sans text-body-md">
            <a href={`tel:${siteConfig.phone}`} className="text-primary hover:underline">
              {siteConfig.phone}
            </a>
          </p>
          <p className="font-sans text-body-md">
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-primary hover:underline"
            >
              {siteConfig.email}
            </a>
          </p>
        </Card>

        <Card>
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col gap-stack-md"
            aria-label="Contact form"
          >
            <Input
              label="Name"
              error={errors.name?.message}
              {...register("name")}
            />
            <Input
              label="Email"
              type="email"
              error={errors.email?.message}
              {...register("email")}
            />
            <div className="flex flex-col gap-stack-sm">
              <label
                htmlFor="message"
                className="font-sans text-label-md font-semibold tracking-wide text-secondary"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? "message-error" : undefined}
                className="w-full rounded-md border border-transparent bg-surface-container px-4 py-3 font-sans text-body-md text-on-surface focus:border-primary focus:shadow-[var(--focus-ring)] focus:outline-none"
                {...register("message")}
              />
              {errors.message && (
                <p id="message-error" role="alert" className="text-label-sm text-error">
                  {errors.message.message}
                </p>
              )}
            </div>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </Card>
      </div>
    </Container>
  );
}
