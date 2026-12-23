import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Youtube,
} from "lucide-react";

const Footer = () => {
  return (
    <footer>
      {/* Top CTA Banner */}
      <div className="relative overflow-hidden bg-[#2B1E54]">
        <img
          src="/assets/image/footer-campus.jpg"
          alt="Beershiva School Campus"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 lg:py-24 text-center text-white">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[10px] font-bold tracking-widest uppercase text-white/90 mb-5">
            ADMISSIONS OPEN • SESSION 2027-2028
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-4">
            Your Kids Deserve the Best Education
          </h2>

          <p className="text-xs sm:text-sm text-white/80 max-w-xl mx-auto mb-8 leading-relaxed">
            Give your child a strong academic foundation, values-driven
            mentoring, and holistic growth at Beershiva Senior Secondary School,
            Chilianaula, Ranikhet.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/registeration"
              className="bg-[#F15A5A] hover:bg-[#d94343] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full inline-flex items-center gap-2 shadow-lg transition-colors"
            >
              <span>Admission Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="https://wa.me/916396569566"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#22C55E] hover:bg-[#16a34a] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full inline-flex items-center gap-2 shadow-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Enquiry</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-white py-14 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-4">
              <img
                src="/assets/image/logo-1.jpg"
                alt="Beershiva School Logo"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-[#6B6580] leading-relaxed max-w-xs mb-5">
              Empowering students since 1994 with academic excellence,
              values-driven mentoring, and holistic development in Chilianaula,
              Ranikhet, Uttarakhand.
            </p>
            <div className="flex items-center gap-2.5">
              <Link
                href="https://www.instagram.com/beershiva_ranikhet?igsh=MW1hbHltenJuZ2tlZA=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#F4F1FA] text-[#2B1E54] hover:bg-[#3B236E] hover:text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </Link>
              <Link
                href="https://www.facebook.com/nndmbeershivaschoolranikhet?mibextid=ZbWKwL"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-[#F4F1FA] text-[#2B1E54] hover:bg-[#3B236E] hover:text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Links Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold tracking-wider uppercase text-[#2B1E54] mb-4">
              LINKS
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#5A5570]">
              <li>
                <Link href="/" className="hover:text-[#F15A5A] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#F15A5A] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/academics"
                  className="hover:text-[#F15A5A] transition-colors"
                >
                  Academics
                </Link>
              </li>
              <li>
                <Link
                  href="/facility"
                  className="hover:text-[#F15A5A] transition-colors"
                >
                  Facilities
                </Link>
              </li>
              <li>
                <Link
                  href="/toppers"
                  className="hover:text-[#F15A5A] transition-colors"
                >
                  Toppers
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold tracking-wider uppercase text-[#2B1E54] mb-4">
              QUICK LINKS
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#5A5570]">
              <li>
                <Link
                  href="/registeration"
                  className="hover:text-[#F15A5A] transition-colors"
                >
                  Admissions
                </Link>
              </li>
              <li>
                <Link
                  href="/fees"
                  className="hover:text-[#F15A5A] transition-colors"
                >
                  Fee &amp; Bank Details
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-[#F15A5A] transition-colors"
                >
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/news-event"
                  className="hover:text-[#F15A5A] transition-colors"
                >
                  News &amp; Events
                </Link>
              </li>
              <li>
                <Link
                  href="/message"
                  className="hover:text-[#F15A5A] transition-colors"
                >
                  Messages
                </Link>
              </li>
              <li>
                <Link
                  href="/disclosure"
                  className="hover:text-[#F15A5A] transition-colors"
                >
                  Disclosure
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold tracking-wider uppercase text-[#2B1E54] mb-4">
              CONTACT US
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-[#5A5570]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F15A5A] shrink-0 mt-0.5" />
                <span>Chilianaula, Ranikhet (Uttarakhand)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F15A5A] shrink-0" />
                <span>6396569566, +91-7668135535, 05966-220928</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F15A5A] shrink-0" />
                <span>beershivaschool@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#3B236E] text-white/90 text-xs py-4">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>
            &copy; 2026 Beershiva Senior Secondary School, Ranikhet. All Rights
            Reserved.
          </p>
          <p>
            Design &amp; Developed By{" "}
            <Link
              href="https://preettech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              Preet Tech
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
