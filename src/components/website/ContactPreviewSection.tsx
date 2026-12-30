"use client";

import * as React from "react";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import AnimatedGradient from "@/components/ui/AnimatedGradient";

const previewEnquirySchema = z.object({
  firstName: z.string().trim().min(2, "Please enter your first name").max(80),
  lastName: z.string().trim().min(2, "Please enter your last name").max(80),
  email: z.string().trim().email("Please enter a valid work email").max(254),
  company: z.string().trim().max(150).optional(),
  service: z.string().min(1, "Please choose a capability"),
  message: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about your project")
    .max(3000),
});

type PreviewEnquiryValues = z.infer<typeof previewEnquirySchema>;

export function ContactPreviewSection() {
  const [previewChecked, setPreviewChecked] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PreviewEnquiryValues>({
    resolver: zodResolver(previewEnquirySchema),
  });

  const onSubmit = () => {
    setPreviewChecked(true);
  };

  const inputClass =
    "w-full rounded-full border border-white/18 bg-white/[0.03] px-5 py-3 font-body text-[14px] text-white placeholder:text-[#A1A1AA] transition-colors focus:border-[var(--color-accent)] focus:outline-none";

  return (
    <section className="relative isolate overflow-hidden bg-[#08080A] py-20 text-white lg:py-28">
      <AnimatedGradient
        config={{
          preset: "custom",
          color1: "#070709",
          color2: "#B91C1C",
          color3: "#0A0A0D",
          rotation: 114,
          proportion: 42,
          scale: 0.45,
          speed: 22,
          distortion: 8,
          swirl: 48,
          swirlIterations: 10,
          softness: 100,
          offset: 320,
          shape: "Edge",
          shapeSize: 22,
        }}
        noise={{ opacity: 0.25, scale: 1 }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[#08080A]/45"
      />
      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Intro + Handwritten Editorial Arrow pointing to the form */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h2 className="type-h2 text-white">Are you ready?</h2>
              <p className="mt-4 max-w-[400px] font-body text-[16px] leading-[1.6] text-[var(--color-muted-dark)]">
                Forward-thinking teams partner with DVCT to turn ideas into
                dependable software, AI workflows and cloud-enabled digital
                products.
              </p>

              {/* Handwritten Callout + Sweeping Hand-Drawn Arrow (Desktop) */}
              <div className="mt-10 hidden items-end gap-3 lg:flex">
                <div className="pb-6">
                  <p className="-rotate-3 font-[family-name:var(--font-hand)] text-[32px] leading-[1.08] text-[var(--color-accent-coral)]">
                    Drop your brief here
                    <br />
                    <span className="text-white/90">
                      to connect with our team
                    </span>
                  </p>
                  <p className="mt-2 -rotate-2 font-[family-name:var(--font-hand)] text-[20px] text-white/50">
                    ~ takes 60 seconds, zero fluff
                  </p>
                </div>

                {/* Organic Hand-Drawn Sweeping Ink Arrow */}
                <svg
                  viewBox="0 0 180 96"
                  fill="none"
                  aria-hidden="true"
                  className="h-24 w-44 shrink-0 text-[var(--color-accent-coral)]"
                >
                  <motion.path
                    d="M8 78 C 46 82, 86 64, 114 42 C 132 28, 148 22, 168 24"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.4 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <motion.path
                    d="M153 13 C 160 18, 165 21, 171 24 C 164 28, 158 34, 154 40"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.7,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />
                </svg>
              </div>

              {/* Mobile Compact Handwritten Callout + Down Arrow */}
              <div className="mt-7 flex items-center gap-3 lg:hidden">
                <p className="-rotate-2 font-[family-name:var(--font-hand)] text-[26px] leading-tight text-[var(--color-accent-coral)]">
                  Drop your brief below to connect
                </p>
                <svg
                  viewBox="0 0 36 36"
                  fill="none"
                  aria-hidden="true"
                  className="h-8 w-8 shrink-0 text-[var(--color-accent-coral)]"
                >
                  <path
                    d="M10 6 C 20 10, 22 18, 20 28"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M14 23 L 20 30 L 27 23"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Right Rounded Pill Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="sr-only">
                    First name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    autoComplete="given-name"
                    placeholder="First Name*"
                    className={inputClass}
                    {...register("firstName")}
                  />
                  {errors.firstName ? (
                    <p className="mt-1.5 pl-4 font-body text-[12px] text-[var(--color-accent-coral)]">
                      {errors.firstName.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="lastName" className="sr-only">
                    Last name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    autoComplete="family-name"
                    placeholder="Last Name*"
                    className={inputClass}
                    {...register("lastName")}
                  />
                  {errors.lastName ? (
                    <p className="mt-1.5 pl-4 font-body text-[12px] text-[var(--color-accent-coral)]">
                      {errors.lastName.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="sr-only">
                    Work email
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Email Address*"
                    className={inputClass}
                    {...register("email")}
                  />
                  {errors.email ? (
                    <p className="mt-1.5 pl-4 font-body text-[12px] text-[var(--color-accent-coral)]">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="company" className="sr-only">
                    Company
                  </label>
                  <input
                    id="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Company"
                    className={inputClass}
                    {...register("company")}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="sr-only">
                  Capability of interest
                </label>
                <select
                  id="service"
                  defaultValue=""
                  className={`${inputClass} appearance-none bg-[#121216]`}
                  {...register("service")}
                >
                  <option value="" disabled>
                    Area of interest*
                  </option>
                  <option value="web-engineering">Web engineering</option>
                  <option value="saas-product-engineering">
                    SaaS &amp; product engineering
                  </option>
                  <option value="ai-automation">AI &amp; automation</option>
                  <option value="cloud-devops">Cloud &amp; DevOps</option>
                  <option value="ecommerce-dashboards">
                    E-commerce &amp; dashboards
                  </option>
                  <option value="custom-software">Custom software</option>
                </select>
                {errors.service ? (
                  <p className="mt-1.5 pl-4 font-body text-[12px] text-[var(--color-accent-coral)]">
                    {errors.service.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="message" className="sr-only">
                  Project description
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Let us know how we can help you*"
                  className="w-full rounded-2xl border border-white/18 bg-white/[0.03] px-5 py-3.5 font-body text-[14px] text-white placeholder:text-[#A1A1AA] transition-colors focus:border-[var(--color-accent)] focus:outline-none"
                  {...register("message")}
                />
                {errors.message ? (
                  <p className="mt-1.5 pl-4 font-body text-[12px] text-[var(--color-accent-coral)]">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button type="submit">
                  Validate preview
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                {previewChecked ? (
                  <p className="font-body text-[13px] text-[var(--color-accent-coral)]">
                    Validation passed (preview mode &mdash; nothing was sent).
                  </p>
                ) : null}
              </div>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
