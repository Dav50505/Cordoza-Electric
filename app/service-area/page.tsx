import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { Section } from '@/components/ui/section';
import { Accordion } from '@/components/accordion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Script from 'next/script';
import { MapPin, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Electrical Contractor Service Area – Northern California Counties | Cordoza Electric',
  description:
    'Cordoza Electric serves Northern California including Solano, Sacramento, Alameda, Contra Costa, Placer, Yolo, San Joaquin, Stanislaus, and Napa counties. Request a quote today.',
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
      name: 'Service Area',
      item: 'https://www.cordozaelectric.com/service-area',
    },
  ],
};

const primaryCounties = [
  {
    title: 'Alameda County – Commercial & Residential Electrical',
    content:
      'Cordoza Electric serves Alameda County with comprehensive electrical services for commercial tenant improvements, industrial facilities, and residential projects. Cities served include Dublin, Pleasanton, Livermore, Fremont, Hayward, and surrounding communities. Looking for an electrician in Alameda County? Cordoza Electric provides fast response times, competitive pricing, and code-compliant electrical work throughout the East Bay region.',
  },
  {
    title: 'Sacramento County – Licensed Electrical Contractor',
    content:
      'As a licensed electrical contractor serving Sacramento County, Cordoza Electric delivers professional electrical services for commercial build-outs, multifamily properties, and residential upgrades. We serve Sacramento, Elk Grove, Citrus Heights, Rancho Cordova, Folsom, and surrounding areas. From office electrical systems to residential panel upgrades, our Sacramento County electrical services meet all California building codes and Title 24 energy requirements.',
  },
  {
    title: 'Contra Costa County – Professional Electrical Services',
    content:
      'Cordoza Electric provides electrical contractor services throughout Contra Costa County, including Concord, Walnut Creek, Antioch, Pittsburg, Martinez, and Richmond. Our Contra Costa County electrical services include commercial electrical installations, industrial power distribution, and residential electrical work. Whether you need a tenant improvement electrician or residential panel upgrade, we deliver professional electrical solutions for Contra Costa County properties.',
  },
  {
    title: 'Solano County – Vacaville-Based Electrical Contractor',
    content:
      'Headquartered in Vacaville, Cordoza Electric is your local electrical contractor for all of Solano County. We serve Vacaville, Fairfield, Vallejo, Benicia, Dixon, Suisun City, and Rio Vista with commercial, industrial, multifamily, and residential electrical services. As a Solano County-based contractor, we provide fast response times and local knowledge of county building departments and inspection requirements. Looking for an electrical contractor in Solano County? Call Cordoza Electric for professional, licensed electrical work.',
  },
];

const extendedCounties = [
  {
    title: 'Placer County (Auburn, Roseville, Rocklin, Lincoln)',
    content:
      'Electrical services for Placer County including Auburn, Roseville, Rocklin, Lincoln, Granite Bay, and Loomis. Commercial electrical, residential panel upgrades, and EV charger installations throughout Placer County.',
  },
  {
    title: 'Yolo County (Woodland, Davis, West Sacramento)',
    content:
      'Cordoza Electric serves Yolo County communities including Woodland, Davis, West Sacramento, and Winters. Commercial tenant improvements, industrial electrical, and residential electrical services for Yolo County properties.',
  },
  {
    title: 'San Joaquin County (Stockton, Tracy, Manteca, Lodi)',
    content:
      'Professional electrical contractor services for San Joaquin County including Stockton, Tracy, Manteca, Lodi, and surrounding areas. Commercial, industrial, and residential electrical work throughout San Joaquin County.',
  },
  {
    title: 'Stanislaus County (Modesto, Turlock, Ceres)',
    content:
      'Electrical services for Stanislaus County including Modesto, Turlock, Ceres, and Riverbank. Commercial electrical installations, industrial electrical systems, and residential electrical upgrades for Stanislaus County clients.',
  },
  {
    title: 'Napa County (Napa, American Canyon, Calistoga)',
    content:
      'Cordoza Electric provides electrical contractor services for Napa County including Napa, American Canyon, Calistoga, and St. Helena. Commercial, residential, and winery electrical services for Napa County properties.',
  },
];

export default function ServiceAreaPage() {
  return (
    <>
      <Script
        id="breadcrumb-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Hero
        title="Electrical Contractor Service Area – Northern California Counties"
        subtitle="Based in Vacaville · License #961512"
        description="Serving commercial, industrial, multifamily, and residential clients across Northern California."
        imageUrl="https://images.ctfassets.net/seqn6hyrh7p7/3grjcJXEd1sjHh2cAHTAtQ/72aa3b343571de714d6eadc46f30c6ef/0_0-75_3.jpeg?w=1500&h=789&fl=progressive&q=70&fm=jpg"
        imageAlt="Electrical contractor serving Northern California counties"
        height="medium"
        ctaPrimary={{ text: 'Request a Quote', href: '/contact' }}
      />

      {/* Overview Section */}
      <Section background="white">
        <div className="max-w-3xl mx-auto">
          <h2 className="mb-6 text-center">Northern California Electrical Contractor</h2>
          <p className="text-lg text-[#555555] mb-6 leading-relaxed">
            Based in Vacaville, <strong>Cordoza Electric Inc.</strong> is a licensed C10 electrical contractor
            serving Northern California. Our service area encompasses the greater Sacramento Valley, East Bay,
            and Central Valley regions, providing professional electrical services for commercial, industrial,
            multifamily, and residential projects.
          </p>
          <p className="text-lg text-[#555555] mb-6 leading-relaxed">
            As a Vacaville-based electrical contractor, we understand the unique building codes, permitting
            requirements, and electrical standards across Northern California counties. Whether you need a
            commercial tenant improvement electrician in Sacramento County, industrial electrical work in
            Alameda County, or residential panel upgrades in Solano County, Cordoza Electric delivers
            professional electrical solutions throughout the region.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link
              href="/residential"
              className="text-[#E07B00] hover:text-[#B85F00] font-semibold underline"
            >
              Residential Services
            </Link>
            <span className="text-[#555555]">·</span>
            <Link
              href="/commercial"
              className="text-[#E07B00] hover:text-[#B85F00] font-semibold underline"
            >
              Commercial Services
            </Link>
            <span className="text-[#555555]">·</span>
            <Link href="/contact" className="text-[#E07B00] hover:text-[#B85F00] font-semibold underline">
              Contact Us
            </Link>
          </div>
        </div>
      </Section>

      {/* Primary Service Counties */}
      <Section background="surface">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-8">
            <MapPin className="h-8 w-8 text-[#E07B00]" />
            <h2 className="mb-0">Primary Service Counties</h2>
          </div>
          <p className="text-lg text-[#555555] mb-8 text-center max-w-2xl mx-auto">
            Our core service area with the fastest response times and deepest local market knowledge. Click any
            county to learn more about our electrical services in that area.
          </p>
          <Accordion items={primaryCounties} />
        </div>
      </Section>

      {/* Extended Coverage */}
      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-8">
            <CheckCircle2 className="h-8 w-8 text-[#E07B00]" />
            <h2 className="mb-0">Extended Coverage Counties</h2>
          </div>
          <p className="text-lg text-[#555555] mb-8 text-center max-w-2xl mx-auto">
            We also serve these Northern California counties for commercial, industrial, and residential
            electrical projects. Click to see cities and communities we serve.
          </p>
          <Accordion items={extendedCounties} />
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="dark">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="mb-6">Serving Your Northern California Location</h2>
          <p className="text-lg text-[#555555] mb-8">
            Don’t see your city listed? Contact us to confirm service availability. Cordoza Electric serves a
            wide area across Northern California for commercial, industrial, and residential electrical projects.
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
