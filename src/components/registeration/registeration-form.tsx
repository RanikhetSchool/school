"use client";
import React, { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import axios from "axios";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { AlertCircle, CheckCircle2 } from "lucide-react";

const CLASS_OPTIONS = [
  "Play Group",
  "Nursery",
  "LKG",
  "UKG",
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
];

const CATEGORY_OPTIONS = [
  { value: "General", label: "General" },
  { value: "OBC", label: "OBC" },
  { value: "SC", label: "SC" },
  { value: "ST", label: "ST" },
  { value: "EWS", label: "EWS" },
];

const optionalMobileSchema = z
  .string()
  .trim()
  .refine((val) => val === "" || /^[0-9]{10}$/.test(val), {
    message: "Please enter a valid 10-digit mobile number.",
  });

const formSchema = z.object({
  classes: z.string().min(1, "Please select the class applying for."),
  name: z
    .string()
    .trim()
    .min(2, "Student name must be at least 2 characters.")
    .max(60, "Student name must be 60 characters or fewer."),
  dob: z.string().min(1, "Date of birth is required."),
  gender: z.string().min(1, "Please select gender."),
  fatherName: z
    .string()
    .trim()
    .min(2, "Father's name must be at least 2 characters.")
    .max(60, "Father's name must be 60 characters or fewer."),
  motherName: z
    .string()
    .trim()
    .min(2, "Mother's name must be at least 2 characters.")
    .max(60, "Mother's name must be 60 characters or fewer."),
  phoneNumber: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, "Please enter a valid 10-digit mobile number."),
  motherPhoneNumber: optionalMobileSchema,
  email: z.string().trim().email("Please enter a valid email address."),
  category: z.string().min(1, "Please select category."),
  lastSchoolName: z.string().trim().max(100),
  referedBy: z.string().trim().max(60),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm consent before submitting.",
  }),
});

const RegisterationForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const todayIso = new Date().toISOString().split("T")[0];

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      classes: "",
      name: "",
      dob: "",
      gender: "",
      fatherName: "",
      motherName: "",
      phoneNumber: "",
      motherPhoneNumber: "",
      email: "",
      category: "",
      lastSchoolName: "",
      referedBy: "",
      consent: false,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSubmitStatus("idle");
    try {
      await axios.post("/api/registeration", {
        classes: values.classes,
        name: values.name,
        dob: values.dob,
        gender: values.gender,
        fatherName: values.fatherName,
        motherName: values.motherName,
        phoneNumber: values.phoneNumber,
        motherPhoneNumber: values.motherPhoneNumber,
        email: values.email,
        category: values.category,
        lastSchoolName: values.lastSchoolName,
        referedBy: values.referedBy,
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
    <section className="bg-[#FAF8FD] py-10 sm:py-14 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-[#EFEAF8] p-6 sm:p-10 shadow-[0_10px_30px_-10px_rgba(43,30,84,0.06)]">
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B1E54] tracking-tight">
              Online Registration Form
            </h1>
            <p className="text-xs sm:text-sm text-[#6B6580] mt-1.5">
              Please fill in accurate student and parent details for Session
              2027–2028. Fields marked with * are required.
            </p>
          </div>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              noValidate
              className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5"
            >
              {/* Row 1: Class Applying For * | Student Full Name * */}
              <FormField
                control={form.control}
                name="classes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs sm:text-sm font-semibold text-[#2B1E54]">
                      Class Applying For *
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-11 rounded-lg border-[#E2E4EC] bg-white text-sm text-[#2B1E54]">
                          <SelectValue placeholder="Select Class" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {CLASS_OPTIONS.map((cls) => (
                          <SelectItem key={cls} value={cls}>
                            {cls}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs sm:text-sm font-semibold text-[#2B1E54]">
                      Student Full Name *
                    </FormLabel>
                    <FormControl>
                      <Input
                        autoComplete="name"
                        placeholder="Enter student's full name"
                        className="h-11 rounded-lg border-[#E2E4EC] bg-white text-sm"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Row 2: Date of Birth * | Gender * */}
              <FormField
                control={form.control}
                name="dob"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs sm:text-sm font-semibold text-[#2B1E54]">
                      Date of Birth *
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="date"
                        autoComplete="bday"
                        min="1995-01-01"
                        max={todayIso}
                        className="h-11 rounded-lg border-[#E2E4EC] bg-white text-sm text-[#2B1E54]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs sm:text-sm font-semibold text-[#2B1E54]">
                      Gender *
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-11 rounded-lg border-[#E2E4EC] bg-white text-sm text-[#2B1E54]">
                          <SelectValue placeholder="Select Gender" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Row 3: Father's Name * | Mother's Name * */}
              <FormField
                control={form.control}
                name="fatherName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs sm:text-sm font-semibold text-[#2B1E54]">
                      Father&apos;s Name *
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter father's full name"
                        className="h-11 rounded-lg border-[#E2E4EC] bg-white text-sm"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="motherName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs sm:text-sm font-semibold text-[#2B1E54]">
                      Mother&apos;s Name *
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter mother's full name"
                        className="h-11 rounded-lg border-[#E2E4EC] bg-white text-sm"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Row 4: Father's Mobile Number / WhatsApp * | Mother's Mobile Number */}
              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs sm:text-sm font-semibold text-[#2B1E54]">
                      Father&apos;s Mobile Number / WhatsApp *
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        className="h-11 rounded-lg border-[#E2E4EC] bg-white text-sm"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="motherPhoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs sm:text-sm font-semibold text-[#2B1E54]">
                      Mother&apos;s Mobile Number
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        className="h-11 rounded-lg border-[#E2E4EC] bg-white text-sm"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Row 5: Email Address * | Category * */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs sm:text-sm font-semibold text-[#2B1E54]">
                      Email Address *
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        autoComplete="email"
                        autoCapitalize="none"
                        spellCheck={false}
                        placeholder="parent@example.com"
                        className="h-11 rounded-lg border-[#E2E4EC] bg-white text-sm"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs sm:text-sm font-semibold text-[#2B1E54]">
                      Category *
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-11 rounded-lg border-[#E2E4EC] bg-white text-sm text-[#2B1E54]">
                          <SelectValue placeholder="Select Category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {CATEGORY_OPTIONS.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Row 6: Previous School Name (if applicable) | Referred By (Optional) */}
              <FormField
                control={form.control}
                name="lastSchoolName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs sm:text-sm font-semibold text-[#2B1E54]">
                      Previous School Name (if applicable)
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Leave blank for Play Group / Nursery"
                        className="h-11 rounded-lg border-[#E2E4EC] bg-white text-sm"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="referedBy"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs sm:text-sm font-semibold text-[#2B1E54]">
                      Referred By (Optional)
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Parent / Alumni / Website"
                        className="h-11 rounded-lg border-[#E2E4EC] bg-white text-sm"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Consent Box */}
              <FormField
                control={form.control}
                name="consent"
                render={({ field }) => (
                  <FormItem className="md:col-span-2 pt-1">
                    <div className="rounded-xl border border-[#E2E4EC] px-4 py-3.5 flex items-start gap-3">
                      <FormControl>
                        <input
                          id="registration-consent"
                          type="checkbox"
                          checked={field.value}
                          onChange={(e) => field.onChange(e.target.checked)}
                          className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-[#2B1E54] shrink-0"
                        />
                      </FormControl>
                      <label
                        htmlFor="registration-consent"
                        className="text-xs sm:text-sm text-[#4A4363] leading-relaxed cursor-pointer"
                      >
                        I consent to Beershiva Senior Secondary School, Ranikhet
                        collecting and using the information submitted in this
                        form solely to process my admission enquiry and contact
                        me regarding admissions.
                      </label>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Submit Button & Feedback */}
              <div className="md:col-span-2 flex flex-col gap-3 pt-1">
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full sm:w-fit bg-[#3B2565] hover:bg-[#2B1A4A] px-8 h-11 rounded-lg text-sm font-semibold"
                >
                  {isLoading ? "Submitting..." : "Submit Registration"}
                </Button>

                {submitStatus === "success" && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-xl bg-[#EEFBF3] border border-[#BBF7D0] p-4 flex items-start gap-2.5 text-xs sm:text-sm text-[#166534]"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#16A34A]" />
                    <span>
                      Registration submitted successfully! Our Ranikhet
                      admissions office will review your details and contact you
                      within 1–2 working days. For urgent queries, call{" "}
                      <a
                        href="tel:+916396569566"
                        className="font-semibold underline"
                      >
                        +91-6396569566
                      </a>
                      .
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
                      Unable to submit your registration right now. Please try
                      again or contact the school office directly at{" "}
                      <a
                        href="tel:+916396569566"
                        className="font-semibold underline"
                      >
                        +91-6396569566
                      </a>
                      .
                    </span>
                  </div>
                )}
              </div>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
};

export default RegisterationForm;
