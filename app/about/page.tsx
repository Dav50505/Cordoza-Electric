import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { Section } from '@/components/ui/section';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Script from 'next/script';
import {
  ShieldCheck,
  Award,
  MapPin,
  CheckCircle2,
  ClipboardList,
  Calculator,
  Lightbulb,
  Wrench,
  FileCheck,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Cordoza Electric – Licensed C10 Electrical Contractor in Northern California',
  description:
    'Cordoza Electric Inc. - C10 licensed electrical contractor serving Northern California since 2003. Commercial, industrial, multifamily & residential electrical services.',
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
      name: 'About',
      item: 'https://www.cordozaelectric.com/about',
    },
  ],
};

const credentials = [
  { icon: ShieldCheck, text: 'C10 #961512' },
  { icon: Award, text: 'Insured' },
  { icon: CheckCircle2, text: '20+ Years' },
  { icon: MapPin, text: 'NorCal' },
];

const processSteps = [
  {
    icon: ClipboardList,
    title: 'Discovery',
    description:
      'We meet on-site to understand your electrical needs, assess existing conditions, and discuss project goals and timelines.',
  },
  {
    icon: Calculator,
    title: 'Estimating',
    description:
      'Detailed cost estimate with transparent pricing, scope of work, and project timeline. No hidden fees or surprises.',
  },
  {
    icon: Lightbulb,
    title: 'Planning',
    description:
      'Engineering coordination, permit applications, and scheduling. We handle all regulatory requirements and project logistics.',
  },
  {
    icon: Wrench,
    title: 'Execution',
    description:
      'Professional installation by licensed electricians with ongoing communication, quality control, and safety protocols.',
  },
  {
    icon: FileCheck,
    title: 'Close-out',
    description:
      'Final inspections, documentation, as-built drawings, and project handoff. We ensure complete satisfaction before closing.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Script
        id="breadcrumb-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Hero
        title="About Cordoza Electric Inc."
        subtitle="Licensed C10 Contractor #961512"
        description="Professional electrical contractor serving Northern California since 2003."
        imageUrl="https://images.ctfassets.net/seqn6hyrh7p7/3grjcJXEd1sjHh2cAHTAtQ/72aa3b343571de714d6eadc46f30c6ef/0_0-75_3.jpeg?w=1500&h=789&fl=progressive&q=70&fm=jpg"
        imageAlt="Professional electrical contractor team at work in Northern California"
        height="medium"
        ctaPrimary={{ text: 'Request a Quote', href: '/contact' }}
      />

      {/* Company Overview */}
      <Section background="white">
        <div className="max-w-3xl mx-auto">
          <h2 className="mb-6 text-center">Your Trusted Electrical Contractor</h2>
          <p className="text-lg text-[#555555] mb-6 leading-relaxed">
            <strong>Cordoza Electric Inc.</strong> is a California C10 licensed electrical contractor (License
            #961512) serving Northern California since 2003. Based in Vacaville, we provide comprehensive
            electrical services for commercial, industrial, multifamily, and residential projects throughout
            the region.
          </p>
          <p className="text-lg text-[#555555] mb-6 leading-relaxed">
            Our expertise spans tenant improvements and office build-outs, industrial electrical installations,
            multifamily property electrical systems, and residential panel upgrades and EV charger
            installations. We serve general contractors, property managers, developers, facility managers, and
            homeowners who require professional, code-compliant electrical work delivered on time and within
            budget.
          </p>
          <p className="text-lg text-[#555555] leading-relaxed">
            With over 20 years of experience in the Northern California electrical contracting industry, we
            bring proven expertise to every project. From small residential upgrades to large commercial
            installations, Cordoza Electric delivers reliable electrical solutions backed by our C10 license,
            comprehensive insurance, and commitment to quality workmanship.
          </p>
        </div>
      </Section>

      {/* Meet the Owner */}
      <Section background="surface">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-12 text-center">Meet the Owner</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[3/4] rounded-md overflow-hidden shadow-lg">
              <Image
                src="https://images.pexels.com/photos/21812143/pexels-photo-21812143/free-photo-of-electrician-working-with-cables.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="Professional electrician Daniel Cordoza at work site"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div>
              <h3 className="text-3xl mb-4">Daniel Cordoza</h3>
              <p className="text-lg text-[#555555] mb-6 leading-relaxed">
                Daniel Cordoza founded Cordoza Electric Inc. in 2003 after recognizing the need for a reliable,
                customer-focused electrical contractor in Northern California. With over two decades of hands-on
                electrical experience, Daniel built the company on principles of quality workmanship,
                transparent communication, and professional service.
              </p>
              <p className="text-lg text-[#555555] mb-6 leading-relaxed">
                A California licensed C10 electrical contractor, Daniel personally oversees every project to
                ensure it meets Cordoza Electric’s high standards for safety, code compliance, and customer
                satisfaction. His expertise spans commercial tenant improvements, industrial electrical systems,
                multifamily properties, and residential electrical work.
              </p>
              <p className="text-lg text-[#555555] mb-8 leading-relaxed">
                Based in Vacaville and serving the entire Northern California region, Daniel and his team have
                completed hundreds of electrical projects for general contractors, property managers, business
                owners, and homeowners. When not on a job site, Daniel stays current with California electrical
                codes and emerging technologies like EV charging infrastructure and energy-efficient lighting
                systems.
              </p>
              
              {/* Credentials Badge Row */}
              <div className="flex flex-wrap gap-6 pt-6 border-t border-gray-300">
                {credentials.map((credential, index) => {
                  const Icon = credential.icon;
                  return (
                    <div key={index} className="flex items-center gap-2 text-[#555555]">
                      <Icon className="h-5 w-5 text-[#E07B00]" />
                      <span className="font-semibold">{credential.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Our Process */}
      <Section background="white">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-6 text-center">Our Process</h2>
          <p className="text-lg text-[#555555] mb-12 text-center max-w-2xl mx-auto">
            From initial consultation to final inspection, our proven process ensures your electrical project is
            completed professionally and efficiently.
          </p>
          <div className="relative">
            {/* Vertical connector line */}
            <div className="absolute left-8 top-12 bottom-12 w-0.5 bg-[#E07B00]/30 hidden md:block" />
            
            <div className="space-y-8">
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="relative flex items-start gap-6">
                    {/* Icon circle */}
                    <div className="relative z-10 flex-shrink-0 w-16 h-16 bg-[#E07B00] text-white rounded-full flex items-center justify-center shadow-lg">
                      <Icon className="h-8 w-8" />
                    </div>
                    {/* Content */}
                    <div className="flex-1 bg-white rounded-md shadow-md p-6 hover:shadow-lg transition-shadow">
                      <h3 className="text-2xl mb-2">{step.title}</h3>
                      <p className="text-[#555555] text-lg">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="dark">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="mb-6">Ready to Work With Us?</h2>
          <p className="text-lg text-[#555555] mb-8">
            Contact Cordoza Electric for professional electrical services in Northern California. Licensed,
            insured, and ready to deliver.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" href="/contact">
              Request a Quote
            </Button>
            <Button variant="secondary" href="/services">
              View Our Services
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
