
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Sparkles,
} from "lucide-react";

const services = [
  "Web Development",
  "App Development",
  "UI/UX Design",
  "AI & Intelligent Solutions",
  "Software & SaaS",
  "AR / VR / MR",
  "Digital Marketing",
  "Other",
];

const budgets = [
  "Under ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹3,00,000",
  "₹3,00,000 – ₹5,00,000",
  "₹5,00,000+",
];

const inputClass =
  "w-full border-0 border-b border-white/15 bg-transparent px-0 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-[#F16B50]";

const labelClass =
  "mb-2 block text-sm font-medium tracking-tight text-white/90";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    contact: "",
    service: "",
    budget: "",
    message: "",
    consent: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setSubmitMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.consent) {
      setIsSuccess(false);
      setSubmitMessage("Please accept the terms and privacy policy.");
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage("");

    const serviceID = "service_eepb51a";
    const templateID = "template_gbyk8ln";
    const publicKey = "lRdwoQlzffyqWWgeb";

    try {
      await emailjs.send(
        serviceID,
        templateID,
        {
          first_name: formData.firstName,
          last_name: formData.lastName,
          user_email: formData.email,
          company_name: formData.company,
          contact_number: formData.contact,
          service: formData.service,
          budget: formData.budget,
          message: formData.message,
        },
        publicKey
      );

      setIsSuccess(true);
      setSubmitMessage(
        "Thank you! Your project enquiry has been sent successfully."
      );

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        contact: "",
        service: "",
        budget: "",
        message: "",
        consent: false,
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setIsSuccess(false);
      setSubmitMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#101010] px-5 py-16 text-white md:px-10 lg:px-16 "
    >
      <div className="mx-auto ">

        {/* Top Border */}
        <div className="mb-10 h-px w-full bg-white/15" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">

          {/* LEFT CONTENT */}
          <div className="flex flex-col">

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/30 px-3 py-1.5">
                <Sparkles size={11} className="text-[#F16B50]" />
                <span className="text-[9px] font-semibold tracking-[0.18em] text-white/80">
                  LET'S WORK TOGETHER
                </span>
              </div>

              <h2 className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl">
                Have a project in mind?
                <span className="block text-white/50">
                  Let's talk.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-7 text-white/55 md:text-base">
                Tell us what you need. Your first conversation
                is with the people who understand your ideas
                and know how to bring them to life.
              </p>

              {/* Booking CTA */}
              <a
                href="mailto:info@amayara.com?subject=Book%20a%2030-minute%20project%20call"
                className="group mt-8 inline-flex items-center gap-3 text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                Rather talk it through?

                <span className="font-semibold text-white">
                  Book a 30 minute call
                </span>

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </motion.div>

            {/* IMAGE */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="group relative mt-12 min-h-[280px] overflow-hidden rounded-xl border border-white/10 sm:min-h-[340px] lg:mt-auto lg:min-h-[540px]"
            >
              <img
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                alt="Amayara Studios creative team"
                className="absolute inset-0 h-full w-full object-cover object-center opacity-80 transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <span className="mb-3 block text-[10px] font-semibold tracking-[0.2em] text-[#F16B50]">
                  AMAYARA STUDIOS
                </span>

                <h3 className="max-w-md text-2xl font-semibold leading-tight tracking-tight text-white md:text-3xl">
                  Creative thinking.
                  <span className="block text-white/60">
                    Technology that moves you forward.
                  </span>
                </h3>

                <div className="mt-5 flex items-center gap-2 text-xs text-white/50">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F16B50]" />
                  Let's build something meaningful.
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT FORM */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="rounded-2xl border border-white/10 bg-[#171717] p-6 sm:p-8 md:p-10 lg:p-12"
          >
            <div className="mb-9">
              <span className="text-[10px] font-semibold tracking-[0.18em] text-[#F16B50]">
                PROJECT ENQUIRY
              </span>

              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white md:text-3xl">
                Tell us about your project.
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/45">
                Share a few details and our team will get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">

              {/* Name + Email */}
              <div className="grid gap-7 sm:grid-cols-2">

                <div>
                  <label htmlFor="firstName" className={labelClass}>
                    Your name *
                  </label>

                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>
                    Work email *
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className={inputClass}
                    required
                  />
                </div>

              </div>

              {/* Company + Phone */}
              <div className="grid gap-7 sm:grid-cols-2">

                <div>
                  <label htmlFor="company" className={labelClass}>
                    Company name
                  </label>

                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact" className={labelClass}>
                    Phone number *
                  </label>

                  <div className="flex items-center gap-3 border-b border-white/15 focus-within:border-[#F16B50]">
                    <span className="shrink-0 text-sm text-white/70">
                      IN&nbsp; +91
                    </span>

                    <input
                      id="contact"
                      name="contact"
                      type="tel"
                      value={formData.contact}
                      onChange={handleChange}
                      placeholder="Your phone number"
                      className="w-full min-w-0 bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/25"
                      required
                    />
                  </div>
                </div>

              </div>

              {/* Service + Budget */}
              <div className="grid gap-7 sm:grid-cols-2">

                <div>
                  <label htmlFor="service" className={labelClass}>
                    Service *
                  </label>

                  <div className="relative">
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className={`${inputClass} cursor-pointer appearance-none pr-7 ${
                        formData.service
                          ? "text-white"
                          : "text-white/30"
                      }`}
                    >
                      <option value="" disabled className="bg-[#171717]">
                        Select a service
                      </option>

                      {services.map((service) => (
                        <option
                          key={service}
                          value={service}
                          className="bg-[#171717] text-white"
                        >
                          {service}
                        </option>
                      ))}
                    </select>

                    <ArrowDown
                      size={15}
                      className="pointer-events-none absolute right-1 top-4 text-white/40"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="budget" className={labelClass}>
                    Budget *
                  </label>

                  <div className="relative">
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      required
                      className={`${inputClass} cursor-pointer appearance-none pr-7 ${
                        formData.budget
                          ? "text-white"
                          : "text-white/30"
                      }`}
                    >
                      <option value="" disabled className="bg-[#171717]">
                        Select a range
                      </option>

                      {budgets.map((budget) => (
                        <option
                          key={budget}
                          value={budget}
                          className="bg-[#171717] text-white"
                        >
                          {budget}
                        </option>
                      ))}
                    </select>

                    <ArrowDown
                      size={15}
                      className="pointer-events-none absolute right-1 top-4 text-white/40"
                    />
                  </div>
                </div>

              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className={labelClass}>
                  Message *
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you need..."
                  rows={4}
                  className={`${inputClass} min-h-[120px] resize-y`}
                  required
                />
              </div>

              {/* Terms */}
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleChange}
                  required
                  className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#F16B50]"
                />

                <span className="text-xs leading-6 text-white/60">
                  I agree to the{" "}
                  <a
                    href="/terms"
                    className="text-white underline underline-offset-2 transition-colors hover:text-[#F16B50]"
                  >
                    terms
                  </a>{" "}
                  and{" "}
                  <a
                    href="/privacy-policy"
                    className="text-white underline underline-offset-2 transition-colors hover:text-[#F16B50]"
                  >
                    privacy policy
                  </a>
                  .
                </span>
              </label>

              {/* Status */}
              {submitMessage && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg border p-3 text-sm ${
                    isSuccess
                      ? "border-green-500/30 bg-green-500/10 text-green-400"
                      : "border-red-500/30 bg-red-500/10 text-red-400"
                  }`}
                >
                  {submitMessage}
                </p>
              )}

              {/* Submit */}
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group flex w-full items-center justify-center gap-3 rounded-lg bg-white px-6 py-4 text-sm font-semibold text-[#171717] transition-all duration-300 hover:bg-[#F16B50] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting
                    ? "Sending your enquiry..."
                    : "Send project enquiry"}

                  {isSubmitting ? (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-current/30 border-t-current" />
                  ) : (
                    <ArrowUpRight
                      size={19}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  )}
                </button>

                <p className="mt-4 text-center text-[11px] leading-5 text-white/35">
                  Your information is kept private and will only
                  be used to respond to your enquiry.
                </p>
              </div>

            </form>
          </motion.div>
        </div>

        {/* Bottom Border */}
        <div className="mt-16 h-px w-full bg-white/15" />

      </div>
    </section>
  );
}
