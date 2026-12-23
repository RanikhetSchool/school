"use client";
import React, { useState } from "react";
import Heading3 from "../heading3";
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
import { AlertCircle, CalendarIcon, CheckCircle2 } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

const CLASS_OPTIONS = [
  "Nursery",
  "LKG",
  "UKG",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11",
  "12",
];

const formSchema = z.object({
  classes: z.string().min(1, "Please select the class sought."),
  name: z
    .string()
    .trim()
    .min(2, "Student name must be at least 2 characters.")
    .max(60, "Student name must be 60 characters or fewer."),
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
  gender: z.string().min(1, "Please select the gender."),
  dob: z.date({
    required_error: "Date of birth is required.",
  }),
  email: z.string().trim().email("Please enter a valid email address."),
  phoneNumber: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, "Please enter a valid 10-digit mobile number."),
  category: z.string().min(1, "Please select a category."),
  lastSchoolName: z
    .string()
    .trim()
    .min(2, "Please enter the previous school name (or N/A)."),
  fatherOccupation: z
    .string()
    .trim()
    .min(2, "Please enter father's occupation."),
  motherOccupation: z
    .string()
    .trim()
    .min(2, "Please enter mother's occupation."),
  annualIncome: z
    .string()
    .trim()
    .min(1, "Please enter approximate annual family income."),
  referedBy: z.string().trim().max(60).optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm parent/guardian consent to submit.",
  }),
});

const RegisterationForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      classes: "",
      name: "",
      fatherName: "",
      motherName: "",
      gender: "",
      email: "",
      phoneNumber: "",
      category: "",
      lastSchoolName: "",
      fatherOccupation: "",
      motherOccupation: "",
      annualIncome: "",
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
        fatherName: values.fatherName,
        motherName: values.motherName,
        gender: values.gender,
        email: values.email,
        phoneNumber: values.phoneNumber,
        category: values.category,
        lastSchoolName: values.lastSchoolName,
        fatherOccupation: values.fatherOccupation,
        motherOccupation: values.motherOccupation,
        annualIncome: values.annualIncome,
        referedBy: values.referedBy || "Self / Website",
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
    <section className="container p-4 sm:p-6 lg:p-10">
      <Heading3 title="Admission Registration Form" />
      <p className="text-center text-xs sm:text-sm text-[#5A5570] max-w-2xl mx-auto mt-3">
        Apply for Session 2027–2028 (Nursery to Class XII) at Beershiva Senior
        Secondary School, Chilianaula, Ranikhet. Our admissions office responds
        within 1–2 working days.
      </p>

      <div className="max-w-4xl mx-auto pt-6 lg:pt-10">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            noValidate
            className="grid grid-cols-1 lg:grid-cols-2 gap-5 bg-white rounded-2xl border border-[#F0ECF8] p-6 sm:p-8 shadow-[0_10px_30px_-10px_rgba(43,30,84,0.06)]"
          >
            <FormField
              control={form.control}
              name="classes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Class Sought *</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select class..." />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {CLASS_OPTIONS.map((cls) => (
                        <SelectItem key={cls} value={cls}>
                          {["Nursery", "LKG", "UKG"].includes(cls)
                            ? cls
                            : `Class ${cls}`}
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
                  <FormLabel>Student Full Name *</FormLabel>
                  <FormControl>
                    <Input
                      autoComplete="name"
                      placeholder="Enter student full name"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="fatherName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Father&apos;s Name *</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter father's full name" {...field} />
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
                  <FormLabel>Mother&apos;s Name *</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter mother's full name" {...field} />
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
                  <FormLabel>Gender *</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender..." />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="dob"
              render={({ field }) => (
                <FormItem className="flex flex-col mt-2">
                  <FormLabel>Date of Birth *</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          type="button"
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) =>
                          date > new Date() || date < new Date("1995-01-01")
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Parent Email *</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      autoComplete="email"
                      autoCapitalize="none"
                      spellCheck={false}
                      placeholder="parent@example.com"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phoneNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Parent Mobile Number *</FormLabel>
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
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category *</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category..." />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="general">General</SelectItem>
                      <SelectItem value="reserved">Reserved</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lastSchoolName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Previous School Name *</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Previous school name (or N/A for Nursery)"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="motherOccupation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mother&apos;s Occupation *</FormLabel>
                  <FormControl>
                    <Input placeholder="Mother's occupation" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="fatherOccupation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Father&apos;s Occupation *</FormLabel>
                  <FormControl>
                    <Input placeholder="Father's occupation" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="annualIncome"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Annual Family Income *</FormLabel>
                  <FormControl>
                    <Input placeholder="Approximate annual income" {...field} />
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
                  <FormLabel>Referred By (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="Referred by (if any)" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="consent"
              render={({ field }) => (
                <FormItem className="lg:col-span-2">
                  <div className="flex items-start gap-2.5 pt-2">
                    <FormControl>
                      <input
                        id="registration-consent"
                        type="checkbox"
                        checked={field.value}
                        onChange={(e) => field.onChange(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-gray-300 accent-[#3B2565]"
                      />
                    </FormControl>
                    <label
                      htmlFor="registration-consent"
                      className="text-xs text-[#5A5570] leading-relaxed cursor-pointer"
                    >
                      I confirm that the details entered are accurate and
                      consent to Beershiva Senior Secondary School, Ranikhet
                      contacting me regarding this admission registration.
                    </label>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="lg:col-span-2 flex flex-col gap-3">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full sm:w-fit bg-[#3B2565] hover:bg-[#2B1A4A] px-8"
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
                    Registration submitted successfully! Our Ranikhet admissions
                    office will review your details and reach out within 1–2
                    working days. For urgent assistance, call{" "}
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
    </section>
  );
};

export default RegisterationForm;
