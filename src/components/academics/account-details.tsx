import React from "react";
import { ShieldCheck } from "lucide-react";

const ACCOUNT_FIELDS = [
  { label: "Bank Account Number", value: "34034073331" },
  { label: "Bank Name", value: "STATE BANK OF INDIA" },
  { label: "Bank Account Type", value: "CURRENT" },
  {
    label: "Beneficiary Name",
    value: "NNDM BEERSHIVA PUBLIC SCHOOL, CHILIYANAULA",
  },
  { label: "IFSC Code", value: "SBIN0009073" },
];

const AccountDetails = () => {
  return (
    <section className="bg-[#FAF8FD] py-14 sm:py-16 lg:py-20">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <header className="text-center max-w-2xl mx-auto mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#2B1E54] tracking-tight">
            Fee &amp; Bank Account Details
          </h1>
          <div className="w-12 h-[3px] bg-[#E83A3A] rounded-full mx-auto mt-3.5 mb-4" />
          <p className="text-xs sm:text-sm text-[#5A5570] leading-relaxed">
            Official bank account details for Beershiva Senior Secondary School,
            Chilianaula, Ranikhet.
          </p>
        </header>

        <div className="bg-white rounded-2xl border border-[#F0ECF8] shadow-[0_10px_30px_-10px_rgba(43,30,84,0.06)] overflow-hidden">
          <table className="w-full text-left border-collapse">
            <caption className="sr-only">
              School Bank Account Details for Fee Transfers
            </caption>
            <tbody>
              {ACCOUNT_FIELDS.map((row, index) => (
                <tr
                  key={row.label}
                  className={index % 2 === 0 ? "bg-[#FAF8FD]" : "bg-white"}
                >
                  <th
                    scope="row"
                    className="py-4 px-5 sm:px-6 text-xs sm:text-sm font-bold text-[#2B1E54] border-b border-[#F0ECF8] w-1/2"
                  >
                    {row.label}
                  </th>
                  <td className="py-4 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-[#5A5570] border-b border-[#F0ECF8]">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 bg-white rounded-2xl border border-[#EFEAF8] p-5 sm:p-6 flex items-start gap-3 text-xs sm:text-sm text-[#5A5570] leading-relaxed">
          <ShieldCheck className="w-5 h-5 text-[#F15A5A] shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-[#2B1E54] mb-1">
              Payment Verification Instructions
            </p>
            <p>
              Before initiating a bank transfer, please confirm the current
              session fee schedule with the school accounts office. After
              payment, share the transaction reference number, student name, and
              class with the office at{" "}
              <a
                href="mailto:beershivaschool@gmail.com"
                className="font-semibold text-[#3B236E] underline"
              >
                beershivaschool@gmail.com
              </a>{" "}
              or call{" "}
              <a
                href="tel:+916396569566"
                className="font-semibold text-[#3B236E] underline"
              >
                +91-6396569566
              </a>{" "}
              to receive your official fee receipt.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AccountDetails;
