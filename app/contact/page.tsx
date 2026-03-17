import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { Section } from '@/components/ui/section';
import ContactForm from '@/components/contact-form';
import Script from 'next/script';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Cordoza Electric – Request an Electrical Quote',
  description:
    'Contact Cordoza Electric for a quote on your electrical project. Serving Northern California. Call 707-400-3219 or submit a request online. Licensed C10 contractor.',
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://www.cordozaelectric.com',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Contact',
      item: 'https://www.cordozaelectric.com/contact',
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <Script
        id="breadcrumb-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Hero
        title="Contact Cordoza Electric"
        subtitle="Licensed C10 Contractor #961512"
        description="Get a quote for your electrical project in Northern California."
        imageUrl="https://images.ctfassets.net/seqn6hyrh7p7/3grjcJXEd1sjHh2cAHTAtQ/72aa3b343571de714d6eadc46f30c6ef/0_0-75_3.jpeg?w=1500&h=789&fl=progressive&q=70&fm=jpg"
        imageAlt="Contact Cordoza Electric for professional electrical services"
        height="small"
      />

      {/* Contact Info */}
      <Section background="white">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center">Get in Touch</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <a
              href="tel:7074003219"
              className="flex flex-col items-center text-center p-6 bg-[#F4F4F2] rounded-md hover:bg-[#E07B00]/10 transition-colors group"
            >
              <Phone className="h-12 w-12 text-[#E07B00] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl mb-2">Phone</h3>
              <p className="text-2xl font-bold text-[#E07B00]">(707) 400-3219</p>
              <p className="text-sm text-[#555555] mt-2">Mon-Fri: 7am-5pm</p>
            </a>
            <a
              href="mailto:daniel@cordozaelectric.com"
              className="flex flex-col items-center text-center p-6 bg-[#F4F4F2] rounded-md hover:bg-[#E07B00]/10 transition-colors group"
            >
              <Mail className="h-12 w-12 text-[#E07B00] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl mb-2">Email</h3>
              <p className="text-lg font-semibold text-[#E07B00] break-all">daniel@cordozaelectric.com</p>
              <p className="text-sm text-[#555555] mt-2">24-48 hour response</p>
            </a>
            <div className="flex flex-col items-center text-center p-6 bg-[#F4F4F2] rounded-md">
              <MapPin className="h-12 w-12 text-[#E07B00] mb-4" />
              <h3 className="text-xl mb-2">Location</h3>
              <p className="text-lg font-semibold text-[#1A1A1A]">Vacaville, CA</p>
              <p className="text-sm text-[#555555] mt-2">Serving Northern California</p>
            </div>
          </div>
          <div className="text-center bg-[#E07B00]/10 p-6 rounded-md">
            <Clock className="h-8 w-8 text-[#E07B00] mx-auto mb-3" />
            <p className="text-lg font-semibold text-[#1A1A1A] mb-2">
              Prefer to talk? Call us at (707) 400-3219
            </p>
            <p className="text-[#555555]">
              Our team is available Monday through Friday, 7:00 AM to 5:00 PM. For after-hours emergencies,
              please leave a message and we’ll return your call promptly.
            </p>
          </div>
        </div>
      </Section>

      {/* Contact Form & Map */}
      <Section background="surface">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="mb-4" id="contact-form">
                Request a Quote or Bid
              </h2>
              <p className="text-lg text-[#555555] mb-6">
                Fill out the form below and we’ll get back to you within 24-48 hours with a detailed estimate
                for your electrical project.
              </p>
              <ContactForm />
            </div>

            {/* Google Map */}
            <div>
              <h2 className="mb-4">Our Service Area</h2>
              <p className="text-lg text-[#555555] mb-6">
                Based in Vacaville, serving the entire Northern California region including Sacramento,
                Alameda, Solano, Contra Costa, and surrounding counties.
              </p>
              <div className="relative w-full h-[400px] rounded-md overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d403165.87284891485!2d-122.27062993583984!3d38.35656117177734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085688bb60a0437%3A0x72ca59d8283a1fbc!2sVacaville%2C%20CA!5e0!3m2!1sen!2sus!4v1710510000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Cordoza Electric service area - Vacaville, Northern California"
                />
              </div>
              <p className="text-sm text-[#555555] mt-4">
                <strong>Service Area:</strong> Solano County, Sacramento County, Alameda County, Contra Costa
                County, Placer County, Yolo County, San Joaquin County, Stanislaus County, Napa County, and
                surrounding Northern California regions.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
