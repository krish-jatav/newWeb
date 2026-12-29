
"use client";

import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

import Heading from "./Heading";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSubmitMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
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
          contact_number: formData.contact,
          message: formData.message,
        },
        publicKey
      );

      setIsSuccess(true);
      setSubmitMessage(
        "Thank you! Your message has been sent successfully."
      );

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        contact: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setIsSuccess(false);
      setSubmitMessage(
        "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#E8E5DF] bg-white px-4 py-3.5 text-sm text-[#202020] outline-none transition-all placeholder:text-gray-400 focus:border-[#F16B50] focus:ring-2 focus:ring-[#F16B50]/10";

  return (
    <section className="bg-[#ffffff] px-5 py-10  ">
      <div className="mx-auto max-w-8xl">

        {/* Section Heading */}
      
{/* Section Heading */}
<div className="mx-auto mb-14 max-w-3xl text-center">

  {/* Eyebrow */}
  <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#F16B50]">
    Get in touch
  </p>

  {/* Reusable Heading */}
  <Heading
    headingText="Let's start a conversation."
    tag="h1"
    align="center"
  />

  {/* Description */}
  <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-gray-600 md:text-lg">
    Have a project in mind or looking for the right technology
    partner? Tell us what you're thinking. We'd love to hear from you.
  </p>

</div>


        {/* Main Layout */}
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* Contact Information */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#080808] p-7 text-white md:p-10">

            <div>
              <h2 className="text-2xl font-semibold md:text-3xl">
                Let's connect.
              </h2>

              <p className="mt-4 max-w-sm text-sm leading-7 text-white/60">
                Whether you have a question, a new idea, or a project
                to discuss, our team is ready to help.
              </p>

              <div className="mt-10 space-y-7">

                {/* Phone */}
                <a
                  href="tel:+919994145508"
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F16B50] transition-colors group-hover:bg-[#F16B50] group-hover:text-white">
                    <Phone size={19} />
                  </div>

                  <div>
                    <p className="mb-1 text-xs text-white/40">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-white/90 transition-colors group-hover:text-[#F16B50]">
                      +91 9994145508
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:info@amayara.com"
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F16B50] transition-colors group-hover:bg-[#F16B50] group-hover:text-white">
                    <Mail size={19} />
                  </div>

                  <div>
                    <p className="mb-1 text-xs text-white/40">
                      Email
                    </p>
                    <p className="text-sm font-medium text-white/90 transition-colors group-hover:text-[#F16B50]">
                      info@amayara.com
                    </p>
                  </div>
                </a>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F16B50]">
                    <MapPin size={19} />
                  </div>

                  <div>
                    <p className="mb-1 text-xs text-white/40">
                      Our Location
                    </p>
                    <p className="max-w-xs text-sm leading-6 text-white/90">
                      Get in touch with our team to discuss your
                      project and collaboration opportunities.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            <div className="mt-12 border-t border-white/10 pt-6">
              <p className="text-sm text-white/50">
                Have something exciting in mind?
              </p>
              <p className="mt-2 text-lg font-medium text-white">
                We'd love to make it happen.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-[#EAE7E0] bg-white p-7 shadow-sm md:p-10">

            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-[#202020]">
                Send us a message
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Fill out the form below and we'll get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="firstName"
                    className="mb-2 block text-sm font-medium text-[#202020]"
                  >
                    First Name *
                  </label>

                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Your first name"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="lastName"
                    className="mb-2 block text-sm font-medium text-[#202020]"
                  >
                    Last Name *
                  </label>

                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Your last name"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-[#202020]"
                >
                  Email Address *
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={inputClass}
                  required
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="contact"
                  className="mb-2 block text-sm font-medium text-[#202020]"
                >
                  Phone Number *
                </label>

                <input
                  type="tel"
                  id="contact"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className={inputClass}
                  required
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-[#202020]"
                >
                  Your Message *
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project..."
                  rows={5}
                  className={`${inputClass} resize-none`}
                  required
                />
              </div>

              {/* Status Message */}
              {submitMessage && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl p-3 text-sm ${
                    isSuccess
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {submitMessage}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#F16B50] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#202020] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? "Sending..." : "Send Message"}

                {isSubmitting ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  <ArrowUpRight
                    size={19}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                )}
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;
