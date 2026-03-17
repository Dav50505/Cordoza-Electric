import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { Section } from '@/components/ui/section';
import { Accordion } from '@/components/accordion';
import { TestimonialSlider } from '@/components/testimonial-slider';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Script from 'next/script';
import { Building2, Users, Clock, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Commercial Electrical Contractor in Northern California | Cordoza Electric',
  description:
    'Commercial electrical contractor for offices, retail, tenant improvements. Licensed C10 contractor serving Northern California. Fast, reliable electrical work. Request a bid today.',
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
      name: 'Commercial Services',
      item: 'https://www.cordozaelectric.com/commercial',
    },
  ],
};

const accordionItems = [
  {
    title: 'Tenant Improvement Electrical for Offices & Retail',
    content:
      'Cordoza Electric specializes in electrical work for commercial tenant improvements, delivering fast-track electrical installations that keep construction schedules on target. We coordinate with general contractors and project managers to provide office lighting, power distribution, data room electrical, and code-compliant installations for offices, retail spaces, and mixed-use developments across Northern California.',
  },
  {
    title: 'Parking Lot & Exterior Lighting Upgrades',
    content:
      'Improve safety, security, and energy efficiency with LED parking lot lighting and exterior building lighting. We design and install commercial-grade lighting systems that reduce operating costs while improving visibility. All installations include proper photocell controls, timers, and compliance with local lighting ordinances.',
  },
  {
    title: 'Commercial Electrical Panel Upgrades & Replacements',
    content:
      'Outdated or undersized electrical panels limit your commercial property’s capacity and create safety risks. We upgrade commercial electrical services to support business growth, new equipment, and increased electrical demands. All panel work includes engineering coordination, permit handling, and utility company liaison.',
  },
  {
    title: 'Restaurant & Kitchen Equipment Electrical',
    content:
      'Specialized electrical installations for commercial kitchens, including hood systems, cooking equipment, refrigeration units, and three-phase power. We understand restaurant electrical requirements and work efficiently to minimize business downtime during installations or upgrades.',
  },
  {
    title: 'Data Center & Server Room Electrical',
    content:
      'Critical power infrastructure for IT environments, including dedicated circuits, UPS systems, PDU installations, and backup power. We coordinate with IT teams to ensure reliable, redundant power for servers, networking equipment, and telecommunications systems.',
  },
  {
    title: 'Code Compliance & Electrical Inspections',
    content:
      'Pre-purchase electrical inspections, code compliance reviews, and remediation of electrical violations. Whether you’re acquiring a commercial property or addressing tenant concerns, we identify electrical issues and provide cost-effective solutions to bring properties into compliance.',
  },
];

const testimonials = [
  {
    name: 'Mike Rodriguez',
    company: 'Rodriguez General Contractors',
    text: 'Cordoza Electric has been our go-to electrical subcontractor for three years. Their work is always on schedule, professionally executed, and competitively priced. Highly recommend for commercial TI projects.',
    rating: 5,
  },
  {
    name: 'Sarah Chen',
    company: 'Bay Area Property Management',
    text: 'We manage over 40 commercial properties and rely on Cordoza Electric for all our electrical needs. Responsive, reliable, and their pricing is always fair. They understand the urgency of tenant issues.',
    rating: 5,
  },
  {
    name: 'David Thompson',
    company: 'Thompson Development Group',
    text: 'Cordoza Electric handled the electrical for our 25,000 sq ft office build-out in Sacramento. Professional from start to finish. Passed all inspections on first try. Will use them again on future projects.',
    rating: 5,
  },
];

export default function CommercialPage() {
  return (
    <>
      <Script
        id="breadcrumb-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Hero
        title="Commercial Electrical Contractor in Northern California"
        subtitle="Licensed C10 Contractor #961512"
        description="Tenant improvements, office build-outs, retail electrical, and commercial electrical systems."
        imageUrl="https://www.tesyes.com/wp-content/uploads/2021/10/commercial-lighting.jpg"
        imageAlt="Modern commercial office lighting installation and electrical systems in Northern California"
        height="medium"
        ctaPrimary={{ text: 'Request a Bid', href: '/contact' }}
      />

      {/* Overview Section */}
      <Section background="white">
        <div className="max-w-3xl mx-auto">
          <h2 className="mb-6 text-center">Commercial Electrical Services for Northern California Businesses</h2>
          <p className="text-lg text-[#555555] mb-6 leading-relaxed">
            Cordoza Electric provides commercial electrical services for general contractors, property
            managers, and business owners throughout Northern California. Based in Vacaville, our licensed C10
            electrical contractor team specializes in tenant improvements, office build-outs, retail
            electrical installations, and commercial electrical system upgrades.
          </p>
          <p className="text-lg text-[#555555] mb-6 leading-relaxed">
            Commercial electrical projects demand coordinated scheduling, clear communication, and minimal
            business disruption. Whether you’re managing a tenant improvement for a new office lease, upgrading
            parking lot lighting for a shopping center, or installing electrical systems for a restaurant, we
            deliver professional electrical work that keeps projects on schedule and within budget.
          </p>
          <p className="text-lg text-[#555555] leading-relaxed">
            We understand the unique challenges of commercial electrical work: tight construction timelines,
            coordinating with multiple trades, working around business operations, and meeting strict code
            requirements. Our approach combines technical expertise with responsive project management, ensuring
            your commercial electrical project is completed correctly and efficiently.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link href="/about" className="text-[#E07B00] hover:text-[#B85F00] font-semibold underline">
              About Cordoza Electric
            </Link>
            <span className="text-[#555555]">·</span>
            <Link href="/contact" className="text-[#E07B00] hover:text-[#B85F00] font-semibold underline">
              Request a Bid
            </Link>
          </div>
        </div>
      </Section>

      {/* Why Choose Section */}
      <Section background="surface">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-8 text-center">Why Commercial Clients Choose Cordoza Electric</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-[#E07B00]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-[#E07B00]" />
              </div>
              <h3 className="text-xl mb-3">On-Schedule Delivery</h3>
              <p className="text-[#555555]">
                We understand construction timelines and coordinate seamlessly with general contractors and
                project managers to keep projects moving forward.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#E07B00]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="h-8 w-8 text-[#E07B00]" />
              </div>
              <h3 className="text-xl mb-3">Code Compliance</h3>
              <p className="text-[#555555]">
                All commercial electrical work meets California Title 24 energy codes and local building
                requirements. We handle all permitting and inspections.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#E07B00]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-[#E07B00]" />
              </div>
              <h3 className="text-xl mb-3">Minimal Disruption</h3>
              <p className="text-[#555555]">
                For occupied buildings, we schedule work during off-hours and coordinate with property
                managers to minimize impact on tenants and business operations.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Services Accordion */}
      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-8 text-center">Commercial Electrical Services</h2>
          <p className="text-lg text-[#555555] mb-8 text-center max-w-2xl mx-auto">
            Click any service below to learn more about our commercial electrical capabilities.
          </p>
          <Accordion items={accordionItems} />
        </div>
      </Section>

      {/* Testimonials */}
      <Section background="surface">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center">What Our Commercial Clients Say</h2>
          <TestimonialSlider testimonials={testimonials} />
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="dark">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="mb-6">Ready to Start Your Commercial Electrical Project?</h2>
          <p className="text-lg text-[#555555] mb-8">
            Contact Cordoza Electric for a competitive bid on your tenant improvement, electrical upgrade, or
            commercial electrical project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" href="/contact">
              Request a Bid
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
