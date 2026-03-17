import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { Section } from '@/components/ui/section';
import { Accordion } from '@/components/accordion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Script from 'next/script';
import { Home, Zap, ShieldCheck, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Residential Electrician Services in Northern California | Cordoza Electric',
  description:
    'Professional residential electrician services: panel upgrades, EV charger installation, lighting, rewiring. Licensed C10 contractor serving Northern California. Request a quote today.',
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
      name: 'Residential Services',
      item: 'https://www.cordozaelectric.com/residential',
    },
  ],
};

const accordionItems = [
  {
    title: 'Panel Upgrades for Aging Homes',
    content:
      'Outdated electrical panels can cause frequent breaker trips, safety hazards, and limit your home’s electrical capacity. Cordoza Electric specializes in upgrading older 100A and 125A panels to modern 200A systems, providing the power you need for modern appliances, HVAC systems, and EV chargers. All panel upgrades include permitting, inspections, and full code compliance.',
  },
  {
    title: 'EV Charger Installation for Homeowners',
    content:
      'Make the switch to electric vehicles with professional Level 2 EV charger installation. We install Tesla Wall Connectors, ChargePoint Home, and other popular EV charging stations, including all necessary electrical work, circuit installation, and permit handling. Most installations are completed in one day.',
  },
  {
    title: 'Whole-Home Lighting Upgrades',
    content:
      'Transform your home with modern LED lighting, recessed can lights, under-cabinet lighting, and landscape lighting. Our lighting upgrades improve energy efficiency, enhance aesthetics, and add value to your property. We design and install custom lighting solutions for kitchens, bathrooms, living spaces, and outdoor areas.',
  },
  {
    title: 'Home Rewiring and Circuit Additions',
    content:
      'Older homes often need rewiring to support modern electrical demands. Cordoza Electric provides complete rewiring services, new circuit installations, and electrical system expansions. Whether you’re remodeling, adding a home office, or upgrading your electrical infrastructure, we deliver safe, code-compliant electrical work.',
  },
  {
    title: 'Electrical Troubleshooting and Repairs',
    content:
      'Electrical problems like flickering lights, tripped breakers, or outlets that don’t work can indicate serious issues. Our experienced electricians diagnose and repair residential electrical problems quickly and safely. We identify root causes, not just symptoms, ensuring lasting solutions.',
  },
  {
    title: 'Ceiling Fan and Fixture Installation',
    content:
      'Professional installation of ceiling fans, chandeliers, pendant lights, and other electrical fixtures. We ensure proper mounting, wiring, and switch configuration for safe, reliable operation. All installations include electrical box upgrades if needed to support fixture weight and electrical load.',
  },
];

export default function ResidentialPage() {
  return (
    <>
      <Script
        id="breadcrumb-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Hero
        title="Residential Electrician Services in Northern California"
        subtitle="Licensed C10 Contractor #961512"
        description="Panel upgrades, EV chargers, lighting, and complete electrical solutions for homeowners."
        imageUrl="https://cdn.abacus.ai/images/3be2ee26-c1ec-49e9-a877-68ebfac7685b.png"
        imageAlt="Professional electrician working in modern California home interior with electrical installations"
        height="medium"
        ctaPrimary={{ text: 'Request a Quote', href: '/contact' }}
      />

      {/* Overview Section */}
      <Section background="white">
        <div className="max-w-3xl mx-auto">
          <h2 className="mb-6 text-center">Professional Residential Electrical Services</h2>
          <p className="text-lg text-[#555555] mb-6 leading-relaxed">
            Cordoza Electric provides comprehensive residential electrical services for homeowners, property
            managers, and remodelers throughout Northern California. Based in Vacaville, our licensed C10
            electrical contractor team delivers professional electrical work that meets California building
            codes and safety standards.
          </p>
          <p className="text-lg text-[#555555] mb-6 leading-relaxed">
            Whether you need a panel upgrade to support modern electrical demands, an EV charger installation
            for your new electric vehicle, or whole-home lighting upgrades, we bring 20+ years of experience
            to every residential electrical project. From permit applications to final inspections, we handle
            all aspects of your electrical work.
          </p>
          <p className="text-lg text-[#555555] leading-relaxed">
            Common projects include upgrading aging electrical panels, installing Tesla and other EV chargers,
            rewiring older homes, adding circuits for kitchen remodels, and troubleshooting electrical
            problems. We serve homeowners across Solano, Sacramento, Alameda, Contra Costa, and surrounding
            counties.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link
              href="/service-area"
              className="text-[#E07B00] hover:text-[#B85F00] font-semibold underline"
            >
              View Service Area
            </Link>
            <span className="text-[#555555]">·</span>
            <Link href="/contact" className="text-[#E07B00] hover:text-[#B85F00] font-semibold underline">
              Request a Quote
            </Link>
          </div>
        </div>
      </Section>

      {/* Why Choose Section */}
      <Section background="surface">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-8 text-center">Why Homeowners Choose Cordoza Electric</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-[#E07B00]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="h-8 w-8 text-[#E07B00]" />
              </div>
              <h3 className="text-xl mb-3">Licensed & Insured</h3>
              <p className="text-[#555555]">
                C10 contractor license #961512. We handle all permits and inspections to ensure your
                electrical work meets California building codes.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#E07B00]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-[#E07B00]" />
              </div>
              <h3 className="text-xl mb-3">On-Time Service</h3>
              <p className="text-[#555555]">
                Transparent scheduling and competitive pricing. We show up when promised and complete work
                within estimated timelines.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#E07B00]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-[#E07B00]" />
              </div>
              <h3 className="text-xl mb-3">Expert Solutions</h3>
              <p className="text-[#555555]">
                20+ years of residential electrical expertise. We solve problems correctly the first time.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Services Accordion */}
      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-8 text-center">Our Residential Electrical Services</h2>
          <p className="text-lg text-[#555555] mb-8 text-center max-w-2xl mx-auto">
            Click any service below to learn more about our residential electrical solutions.
          </p>
          <Accordion items={accordionItems} />
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="dark">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="mb-6">Ready to Upgrade Your Home’s Electrical System?</h2>
          <p className="text-lg text-[#555555] mb-8">
            Contact Cordoza Electric for a fast quote on panel upgrades, EV chargers, lighting, and more.
            Serving Northern California homeowners.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" href="/contact">
              Request a Quote
            </Button>
            <Button variant="secondary" href="tel:7074003219">
              Call 707-400-3219
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
