import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Instagram, Star } from 'lucide-react';

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/residential', label: 'Residential' },
  { href: '/commercial', label: 'Commercial' },
  { href: '/about', label: 'About' },
  { href: '/service-area', label: 'Service Area' },
  { href: '/contact', label: 'Contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Cordoza Electric Inc.</h3>
            <div className="space-y-3 text-gray-300">
              <p className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>Serving Northern California</span>
              </p>
              <p className="flex items-center">
                <Phone className="h-5 w-5 mr-2 flex-shrink-0" aria-hidden="true" />
                <a href="tel:7074003219" className="hover:text-[#E07B00] transition-colors">
                  707-400-3219
                </a>
              </p>
              <p className="flex items-center">
                <Mail className="h-5 w-5 mr-2 flex-shrink-0" aria-hidden="true" />
                <a
                  href="mailto:daniel@cordozaelectric.com"
                  className="hover:text-[#E07B00] transition-colors"
                >
                  daniel@cordozaelectric.com
                </a>
              </p>
              <p className="text-sm text-gray-400 mt-4">
                License #961512
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-[#E07B00] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Hours */}
          <div>
            <h3 className="text-xl font-bold mb-4">Connect With Us</h3>
            <div className="flex space-x-4 mb-6">
              <a
                href="https://facebook.com/cordozaelectric"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[#E07B00] transition-colors"
                aria-label="Visit our Facebook page"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="https://instagram.com/cordozaelectric"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[#E07B00] transition-colors"
                aria-label="Visit our Instagram page"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                href="https://yelp.com/biz/cordoza-electric"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[#E07B00] transition-colors"
                aria-label="View our Yelp reviews"
              >
                <Star className="h-6 w-6" />
              </a>
            </div>
            <div className="text-gray-300 text-sm">
              <p className="font-semibold mb-2">Business Hours</p>
              <p>Monday - Friday: 7:00 AM - 5:00 PM</p>
              <p>Saturday: By appointment</p>
              <p>Sunday: Closed</p>
              <p className="mt-2 text-gray-400">24/7 Emergency Service Available</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>
            &copy; {currentYear} Cordoza Electric Inc. All rights reserved. | License #961512
          </p>
        </div>
      </div>
    </footer>
  );
}
