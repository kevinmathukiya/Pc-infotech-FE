import React from "react";
import Link from "next/link";
import { MapPin, Phone, Briefcase, Mail } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-12 select-none relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2 space-y-4">
            <Logo className="h-10 w-auto" textSize="text-2xl text-white" />
            <p className="text-sm text-slate-400 leading-normal max-w-sm">
              Professional repair center for HP and Canon printers, laptops, and desktops. Over 20 years of trusted service in Surat.
            </p>
          </div>
          <div>
            <h5 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Links</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home Page
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/spareparts" className="hover:text-white transition-colors">
                  Genuine Spare Parts
                </Link>
              </li>
              <li>
                <Link href="/diagnostic" className="hover:text-white transition-colors">
                  Diagnostics Wizard
                </Link>
              </li>
              <li>
                <Link href="/locations" className="hover:text-white transition-colors">
                  Service Locations
                </Link>
              </li>
              <li>
                <Link href="/payment" className="hover:text-white transition-colors">
                  Payment Details
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Business Details</h5>
            <div className="text-xs text-slate-400 space-y-3">
              <div className="flex gap-2 items-start">
                <MapPin className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                <span>103, 104 Green Plaza, New Adajan Road, Surat 395009, Gujarat</span>
              </div>
              <div className="flex gap-2 items-center">
                <Phone className="w-4 h-4 text-brand-red shrink-0" />
                <span>+91 99254 35034 / +91 84607 06458</span>
              </div>
              <div className="flex gap-2 items-center">
                <Briefcase className="w-4 h-4 text-brand-red shrink-0" />
                <span>GSTIN: 24AVZPG7614G1Z9</span>
              </div>
              <div className="flex gap-2 items-center">
                <Mail className="w-4 h-4 text-brand-red shrink-0" />
                <span>logolineenterprise@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
        <hr className="border-slate-800 my-6" />
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 font-semibold gap-4">
          <span>© {new Date().getFullYear()} PC Infotech / Logoline Enterprise. All Rights Reserved.</span>
          <span>Designed in Surat</span>
        </div>
      </div>
    </footer>
  );
}
