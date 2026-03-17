import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { Section } from '@/components/ui/section';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Script from 'next/script';
import {
  Building2,
  Factory,
  Home as HomeIcon,
  Zap,
  Lightbulb,
  ShieldCheck,
  Wrench,
  LayoutGrid,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Electrical Services – Commercial, Industrial, Multifamily, Residential | Cordoza Electric',
  description:
    'Complete electrical services for commercial, industrial, multifamily, and residential projects in Northern California. Licensed C10 contractor. Request a quote today.',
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
      name: 'Services',
      item: 'https://www.cordozaelectric.com/services',
    },
  ],
};

const commercialServices = [
  'Tenant improvement electrical',
  'Office & retail lighting design and installation',
  'Electrical panel upgrades and replacements',
  'Data center and server room electrical',
  'Parking lot and exterior lighting',
  'Code compliance and electrical inspections',
];

const manufacturingServices = [
  'Heavy machinery and equipment wiring',
  'Industrial power distribution systems',
  'Motor controls and automation',
  'High-voltage electrical installations',
  'Facility electrical maintenance',
  'Emergency electrical repairs',
];

const multifamilyServices = [
  'Apartment and condominium electrical systems',
  'Common area lighting and power',
  'Electrical service upgrades for multi-unit properties',
  'Tenant unit electrical work',
  'Energy-efficient lighting retrofits',
  'Property-wide electrical maintenance',
];

const residentialServices = [
  'Whole-house electrical panel upgrades',
  'EV charger installation (Tesla, ChargePoint, etc.)',
  'Interior and exterior lighting upgrades',
  'Ceiling fan and fixture installation',
  'Home rewiring and circuit additions',
  'Electrical troubleshooting and repairs',
];

export default function ServicesPage() {
  return (
    <>
      <Script
        id="breadcrumb-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Hero
        title="Electrical Services — Commercial, Industrial, Multifamily & Residential"
        subtitle="Licensed C10 Contractor #961512"
        description="Comprehensive electrical solutions for projects of all sizes across Northern California."
        imageUrl="https://images.ctfassets.net/seqn6hyrh7p7/3grjcJXEd1sjHh2cAHTAtQ/72aa3b343571de714d6eadc46f30c6ef/0_0-75_3.jpeg?w=1500&h=789&fl=progressive&q=70&fm=jpg"
        imageAlt="Professional electrical services across Northern California"
        height="medium"
        ctaPrimary={{ text: 'Request a Quote', href: '/contact' }}
      />

      {/* Overview Section */}
      <Section background="white">
        <div className="max-w-3xl mx-auto">
          <h2 className="mb-6 text-center">Full-Service Electrical Contractor</h2>
          <p className="text-lg text-[#555555] mb-6 leading-relaxed">
            Cordoza Electric provides comprehensive electrical services for commercial, industrial,
            multifamily, and residential projects throughout Northern California. Based in Vacaville, our
            licensed C10 electrical contractor team delivers professional, code-compliant electrical work on
            time and within budget.
          </p>
          <p className="text-lg text-[#555555] mb-6 leading-relaxed">
            Whether you’re a general contractor managing a commercial tenant improvement, a property manager
            overseeing multifamily electrical upgrades, or a homeowner needing a panel upgrade or EV charger
            installation, we have the expertise and resources to execute your electrical project efficiently.
          </p>
          <p className="text-lg text-[#555555] leading-relaxed">
            Our approach combines technical expertise, transparent communication, and a commitment to safety
            and quality. We handle all permitting, inspections, and code compliance requirements, ensuring
            your electrical project meets California building standards. From design-build services to
            maintenance and emergency repairs, Cordoza Electric is your trusted electrical contractor in
            Northern California.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link
              href="/service-area"
              className="text-[#E07B00] hover:text-[#B85F00] font-semibold underline"
            >
              View Our Service Area
            </Link>
            <span className="text-[#555555]">·</span>
            <Link href="/contact" className="text-[#E07B00] hover:text-[#B85F00] font-semibold underline">
              Request a Quote
            </Link>
          </div>
        </div>
      </Section>

      {/* Commercial Electrical */}
      <Section background="surface" id="commercial">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Building2 className="h-10 w-10 text-[#E07B00]" />
              <h2 className="mb-0">Commercial Electrical</h2>
            </div>
            <p className="text-lg text-[#555555] mb-6 leading-relaxed">
              Electrical solutions for offices, retail spaces, restaurants, and commercial properties.
              Cordoza Electric works with general contractors, property managers, and business owners to
              deliver tenant improvements, lighting upgrades, and electrical system installations that keep
              projects on schedule and within budget.
            </p>
            <ul className="space-y-3 mb-6">
              {commercialServices.map((service, index) => (
                <li key={index} className="flex items-start text-[#555555]">
                  <Zap className="h-5 w-5 text-[#E07B00] mr-2 mt-0.5 flex-shrink-0" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
            <Button variant="primary" href="/commercial">
              Commercial Services Details
            </Button>
          </div>
          <div className="bg-white rounded-md shadow-lg p-8">
            <h3 className="text-2xl mb-4">Typical Commercial Projects</h3>
            <ul className="space-y-3 text-[#555555]">
              <li>• Office tenant improvements with lighting and power distribution</li>
              <li>• Retail store electrical systems and display lighting</li>
              <li>• Restaurant kitchen equipment wiring and hood systems</li>
              <li>• Medical office electrical installations</li>
              <li>• Warehouse and distribution center lighting upgrades</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Manufacturing & Industrial */}
      <Section background="white" id="manufacturing">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 bg-[#F4F4F2] rounded-md shadow-lg p-8">
            <h3 className="text-2xl mb-4">Industrial Expertise</h3>
            <ul className="space-y-3 text-[#555555]">
              <li>• 480V three-phase power distribution</li>
              <li>• Production equipment electrical hookups</li>
              <li>• Facility expansion electrical work</li>
              <li>• Emergency power and backup systems</li>
              <li>• Ongoing electrical maintenance contracts</li>
            </ul>
          </div>
          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-3 mb-4">
              <Factory className="h-10 w-10 text-[#E07B00]" />
              <h2 className="mb-0">Manufacturing & Industrial</h2>
            </div>
            <p className="text-lg text-[#555555] mb-6 leading-relaxed">
              Heavy-duty electrical services for manufacturing facilities, warehouses, and industrial
              operations. We understand the critical importance of minimizing downtime and ensuring reliable
              power for production equipment and processes.
            </p>
            <ul className="space-y-3 mb-6">
              {manufacturingServices.map((service, index) => (
                <li key={index} className="flex items-start text-[#555555]">
                  <Zap className="h-5 w-5 text-[#E07B00] mr-2 mt-0.5 flex-shrink-0" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
            <Button variant="primary" href="/contact">
              Request Industrial Quote
            </Button>
          </div>
        </div>
      </Section>

      {/* Multifamily Residential */}
      <Section background="surface" id="multifamily">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <LayoutGrid className="h-10 w-10 text-[#E07B00]" />
              <h2 className="mb-0">Multifamily Residential</h2>
            </div>
            <p className="text-lg text-[#555555] mb-6 leading-relaxed">
              Electrical services for apartment complexes, condominiums, and multi-unit residential
              properties. Cordoza Electric partners with property developers, building managers, and HOAs to
              deliver electrical work that meets code requirements and property standards.
            </p>
            <ul className="space-y-3 mb-6">
              {multifamilyServices.map((service, index) => (
                <li key={index} className="flex items-start text-[#555555]">
                  <Zap className="h-5 w-5 text-[#E07B00] mr-2 mt-0.5 flex-shrink-0" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
            <Button variant="primary" href="/contact">
              Request Multifamily Quote
            </Button>
          </div>
          <div className="bg-white rounded-md shadow-lg p-8">
            <h3 className="text-2xl mb-4">Multifamily Projects</h3>
            <ul className="space-y-3 text-[#555555]">
              <li>• New construction multifamily electrical</li>
              <li>• Property-wide LED lighting retrofits</li>
              <li>• Electrical panel replacements and upgrades</li>
              <li>• Pool and spa electrical systems</li>
              <li>• Electric vehicle charging stations for residents</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Residential */}
      <Section background="white" id="residential">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 bg-[#F4F4F2] rounded-md shadow-lg p-8">
            <h3 className="text-2xl mb-4">Common Residential Projects</h3>
            <ul className="space-y-3 text-[#555555]">
              <li>• 200A panel upgrades for older homes</li>
              <li>• Level 2 EV charger installations (Tesla, etc.)</li>
              <li>• Kitchen and bathroom lighting upgrades</li>
              <li>• Outdoor landscape lighting installations</li>
              <li>• Electrical inspections and code compliance</li>
            </ul>
          </div>
          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-3 mb-4">
              <HomeIcon className="h-10 w-10 text-[#E07B00]" />
              <h2 className="mb-0">Residential Electrical</h2>
            </div>
            <p className="text-lg text-[#555555] mb-6 leading-relaxed">
              Professional electrical services for homeowners, property managers, and remodelers throughout
              Northern California. From panel upgrades and EV charger installations to whole-home electrical
              projects, we deliver safe, code-compliant residential electrical work.
            </p>
            <ul className="space-y-3 mb-6">
              {residentialServices.map((service, index) => (
                <li key={index} className="flex items-start text-[#555555]">
                  <Zap className="h-5 w-5 text-[#E07B00] mr-2 mt-0.5 flex-shrink-0" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
            <Button variant="primary" href="/residential">
              Residential Services Details
            </Button>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="dark">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="mb-6">Ready to Discuss Your Electrical Project?</h2>
          <p className="text-lg text-[#555555] mb-8">
            Contact Cordoza Electric for a fast, competitive quote. Licensed C10 contractor serving Northern
            California.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" href="/contact">
              Request a Quote
            </Button>
            <Button variant="secondary" href="/service-area">
              View Service Area
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
