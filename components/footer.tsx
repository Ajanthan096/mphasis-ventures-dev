import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Send,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import Image from "next/image";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative">
      {/* Newsletter CTA Section */}
      

      {/* Main Footer */}
      <div className="bg-gray-900 text-gray-300">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Link href="/" className="flex items-center gap-3">
                    <Image
                      src="/Logo.png"
                      alt="Mphasis Ventures Logo"
                      width={200}
                      height={70}
                      className="drop-shadow-lg"
                    />
                  </Link>
                </div>
                <p className="text-gray-400 leading-relaxed mb-6">
                  We believe in building ventures that make a difference —
                  where business success and human compassion go hand in
                  hand. Empowering organizations to grow responsibly and
                  create meaningful impact.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-white font-semibold mb-4">
                  Contact Information
                </h4>
                <a
                  href="mailto:info@mphasisventures.com"
                  className="flex items-center gap-3 hover:text-indigo-400 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center">
                    <Mail size={16} />
                  </div>
                  <span>info@mphasisventures.com</span>
                </a>
                <a
                  href="tel:+61xxxxxxxxx"
                  className="flex items-center gap-3 hover:text-indigo-400 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center">
                    <Phone size={16} />
                  </div>
                  <span>+61 xxx xxxx xxx</span>
                </a>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center">
                    <MapPin size={16} />
                  </div>
                  <span>Perth, Western Australia</span>
                </div>
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">
                Company
              </h4>
              <ul className="space-y-3">
                {[
                  { href: "/", label: "Home" },
                  { href: "/about", label: "About Us" },
                  { href: "/services", label: "Services" },
                  { href: "/partners", label: "Partners" },
                  { href: "/contact", label: "Contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-indigo-400 transition-colors hover:translate-x-1 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">
                Services
              </h4>
              <ul className="space-y-3">
                {[
                  "Business Support",
                  "Engineering Support",
                  "Software Development",
                  "AI Solutions",
                  "Cloud Services",
                ].map((service) => (
                  <li key={service}>
                    <Link
                      href="/services"
                      className="hover:text-indigo-400 transition-colors hover:translate-x-1 inline-block"
                    >
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">
                Resources
              </h4>
              <ul className="space-y-3">
                {[
                  { href: "/privacy", label: "Privacy Policy" },
                  { href: "/terms", label: "Terms of Service" },
                  { href: "/cookies", label: "Cookie Policy" },
                  { href: "/sitemap", label: "Sitemap" },
                  { href: "/faq", label: "FAQ" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-indigo-400 transition-colors hover:translate-x-1 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social Media & Bottom Bar */}
          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-center md:text-left">
                <p className="text-gray-400 text-sm flex items-center gap-2 justify-center md:justify-start">
                  © {currentYear} Mphasis Ventures. Made with{" "}
                  <Heart size={16} className="text-red-500 fill-current" />{" "}
                  in Perth
                </p>
              </div>

              <div className="flex gap-4">
                {[
                  { icon: Facebook, href: "#", label: "Facebook" },
                  { icon: Twitter, href: "#", label: "Twitter" },
                  { icon: Linkedin, href: "#", label: "LinkedIn" },
                  { icon: Instagram, href: "#", label: "Instagram" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 flex items-center justify-center transition-all hover:scale-110"
                    aria-label={social.label}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Accent Bar */}
      <div className="h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600"></div>
    </footer>
  );
}