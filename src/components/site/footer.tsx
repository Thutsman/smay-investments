import Link from "next/link";
import { Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white py-12 px-6">
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Company Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">SMAY Investments</h3>
          <p className="text-white/80 text-sm mb-4">
            Multidisciplinary consulting firm delivering solutions in engineering, surveying, planning, and safety across South Africa.
          </p>
          <ul className="space-y-2 text-sm text-white/70">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> 17 Dayna Crescent, Gonubie, East London</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +27 82 816 1359</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> sunboy@smayinvestments.co.za</li>
          </ul>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Navigate</h3>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link href="/" className="hover:text-brand-gold transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-brand-gold transition-colors">About Us</Link></li>
            <li><Link href="/services" className="hover:text-brand-gold transition-colors">Services</Link></li>
            <li><Link href="/projects" className="hover:text-brand-gold transition-colors">Projects</Link></li>
            <li><Link href="/contact" className="hover:text-brand-gold transition-colors">Contact</Link></li>
            <li><Link href="/downloads" className="hover:text-brand-gold transition-colors">Downloads</Link></li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Connect</h3>
          <div className="flex gap-4">
            <a href="#" aria-label="Facebook" className="hover:text-brand-gold transition-colors"><Facebook className="h-5 w-5" /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-brand-gold transition-colors"><Linkedin className="h-5 w-5" /></a>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center text-sm text-white/50">
        &copy; {new Date().getFullYear()} SMAY Investments. All rights reserved.
      </div>
    </footer>
  );
}

