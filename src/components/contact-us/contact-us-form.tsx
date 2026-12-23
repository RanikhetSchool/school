"use client";
import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "../ui/textarea";
import axios from "axios";
import { AlertCircle, CheckCircle2 } from "lucide-react";

const formSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "First name must be at least 2 characters.")
    .max(50),
  lastName: z
    .string()
    .trim()
    .min(2, "Last name must be at least 2 characters.")
    .max(50),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, "Please enter a valid 10-digit phone number."),
  subject: z.string().trim().min(2, "Please enter a subject.").max(120),
  message: z.string().trim().min(5, "Please enter your enquiry message."),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm consent before submitting.",
  }),
});

const ContactUsForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      consent: false,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSubmitStatus("idle");
    try {
      await axios.post("/api/contact-us", {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        phone: values.phone,
        subject: values.subject,
        message: values.message,
      });

      setSubmitStatus("success");
      form.reset();
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="p-6 sm:p-10 relative">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
          className="space-y-4"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name *</FormLabel>
                  <FormControl>
                    <Input
                      autoComplete="given-name"
                      placeholder="Enter your first name"
                      className="w-full"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Last Name *</FormLabel>
                  <FormControl>
                    <Input
                      autoComplete="family-name"
                      placeholder="Enter your last name"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email *</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      autoComplete="email"
                      autoCapitalize="none"
                      spellCheck={false}
                      placeholder="Enter your email"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone *</FormLabel>
                  <FormControl>
                    <Input
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      maxLength={10}
                      placeholder="10-digit mobile number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Subject *</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g. Admission Enquiry / Campus Visit"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Message *</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Mention student's current class, class sought, or your question"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="consent"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-start gap-2.5 pt-1">
                  <FormControl>
                    <input
                      id="contact-consent"
                      type="checkbox"
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-gray-300 accent-[#3B2565]"
                    />
                  </FormControl>
                  <label
                    htmlFor="contact-consent"
                    className="text-xs text-[#5A5570] leading-relaxed cursor-pointer"
                  >
                    I consent to Beershiva Senior Secondary School, Ranikhet
                    using these details to respond to my enquiry.
                  </label>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={isLoading}
            className="bg-[#3B2565] hover:bg-[#2B1A4A]"
          >
            {isLoading ? "Sending..." : "Send Message"}
          </Button>

          {submitStatus === "success" && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl bg-[#EEFBF3] border border-[#BBF7D0] p-4 flex items-start gap-2.5 text-xs sm:text-sm text-[#166534]"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#16A34A]" />
              <span>
                Thank you! Your message has been received. Our school office
                will respond within 1–2 working days.
              </span>
            </div>
          )}

          {submitStatus === "error" && (
            <div
              role="alert"
              aria-live="assertive"
              className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-4 flex items-start gap-2.5 text-xs sm:text-sm text-[#991B1B]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#EF4444]" />
              <span>
                Could not send your message right now. Please call us at{" "}
                <a href="tel:+916396569566" className="font-semibold underline">
                  +91-6396569566
                </a>{" "}
                or email{" "}
                <a
                  href="mailto:beershivaschool@gmail.com"
                  className="font-semibold underline"
                >
                  beershivaschool@gmail.com
                </a>
                .
              </span>
            </div>
          )}
        </form>
      </Form>
      <div className="hidden sm:block absolute pointer-events-none opacity-80">
        <img
          src={"/assets/image/letter_send 1.png"}
          alt=""
          aria-hidden="true"
          width={200}
          height={200}
        />
      </div>
    </div>
  );
};

export default ContactUsForm;
