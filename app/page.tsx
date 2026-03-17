import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { Section } from '@/components/ui/section';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import {
  Building2,
  Factory,
  Home,
  Lightbulb,
  ShieldCheck,
  Award,
  MapPin,
  CheckCircle2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Cordoza Electric | Commercial & Residential Electrical Contractor – Northern California',
  description:
    'Professional electrical contractor serving Northern California. Commercial, industrial, multifamily & residential services. Licensed C10 #961512. Request a quote today.',
};

const services = [
  {
    icon: Building2,
    title: 'Commercial Electrical',
    description:
      'Tenant improvements, office build-outs, retail lighting, and electrical system upgrades.',
    whoFor: 'For: General contractors, property managers, business owners',
    href: '/commercial',
  },
  {
    icon: Factory,
    title: 'Industrial & Manufacturing',
    description:
      'Heavy machinery wiring, power distribution, industrial controls, and facility electrical systems.',
    whoFor: 'For: Manufacturing facilities, warehouses, production plants',
    href: '/services#manufacturing',
  },
  {
    icon: Home,
    title: 'Multifamily Residential',
    description:
      'Apartment complexes, condominiums, multi-unit properties, and common area electrical work.',
    whoFor: 'For: Property developers, building managers, HOAs',
    href: '/services#multifamily',
  },
  {
    icon: Lightbulb,
    title: 'Residential Services',
    description:
      'Panel upgrades, EV charger installation, lighting upgrades, and whole-home electrical solutions.',
    whoFor: 'For: Homeowners, property managers, remodelers',
    href: '/residential',
  },
];

const credentials = [
  { icon: ShieldCheck, text: 'C10 License #961512' },
  { icon: Award, text: 'Fully Insured' },
  { icon: CheckCircle2, text: '20+ Years Experience' },
  { icon: MapPin, text: 'Northern California' },
];

const projects = [
  {
    type: 'Commercial Office Tenant Improvement',
    location: 'Sacramento, CA',
    outcome: 'Complete electrical system for 8,000 sq ft office space, on-time and under budget',
  },
  {
    type: 'Residential Panel Upgrade & EV Charger',
    location: 'Vacaville, CA',
    outcome: '200A service upgrade with Tesla charger installation, same-day completion',
  },
  {
    type: 'Multifamily Complex Lighting Retrofit',
    location: 'Fairfield, CA',
    outcome: 'LED retrofit for 120-unit complex, 40% energy savings achieved',
  },
  {
    type: 'Industrial Facility Power Distribution',
    location: 'Dixon, CA',
    outcome: 'New 480V distribution system for manufacturing expansion',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Hero
        id="hero"
        title="Professional Electrical Contractor Serving Northern California"
        subtitle="Serving Northern California · License #961512"
        description="Commercial, industrial, multifamily & residential electrical services by licensed professionals."
        imageUrl="https://images.ctfassets.net/seqn6hyrh7p7/3grjcJXEd1sjHh2cAHTAtQ/72aa3b343571de714d6eadc46f30c6ef/0_0-75_3.jpeg?w=1500&h=789&fl=progressive&q=70&fm=jpg"
        imageAlt="Professional electrician working at modern construction site in Northern California"
        ctaPrimary={{ text: 'Request a Quote', href: '/contact' }}
        ctaSecondary={{ text: 'Call 707-400-3219', href: 'tel:7074003219' }}
      />

      {/* Problem-Solution Section */}
      <Section background="white" className="">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="mb-6">Electrical Solutions for Northern California</h2>
          <p className="text-lg text-[#555555] mb-8 max-w-prose mx-auto">
            Whether you’re a general contractor, property manager, or homeowner in Northern California,
            Cordoza Electric delivers reliable electrical solutions. Based in Vacaville and serving the
            greater Northern California region, we specialize in commercial tenant improvements, industrial
            installations, multifamily projects, and residential upgrades.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            <div className="text-left">
              <h3 className="text-xl font-bold text-[#E07B00] mb-3">Problems We Solve</h3>
              <ul className="space-y-2 text-[#555555]">
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-[#E07B00] mr-2 mt-0.5 flex-shrink-0" />
                  <span>Outdated electrical panels causing safety concerns and tripped breakers</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-[#E07B00] mr-2 mt-0.5 flex-shrink-0" />
                  <span>Commercial build-outs that need fast, coordinated electrical work</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-[#E07B00] mr-2 mt-0.5 flex-shrink-0" />
                  <span>Industrial facilities requiring reliable power distribution and minimal downtime</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-[#E07B00] mr-2 mt-0.5 flex-shrink-0" />
                  <span>EV charger installations for modern homeowners and businesses</span>
                </li>
              </ul>
            </div>
            <div className="text-left">
              <h3 className="text-xl font-bold text-[#E07B00] mb-3">Why Choose Cordoza Electric</h3>
              <ul className="space-y-2 text-[#555555]">
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-[#E07B00] mr-2 mt-0.5 flex-shrink-0" />
                  <span>C10 licensed contractor with 20+ years serving Northern California</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-[#E07B00] mr-2 mt-0.5 flex-shrink-0" />
                  <span>On-time project delivery with transparent, competitive pricing</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-[#E07B00] mr-2 mt-0.5 flex-shrink-0" />
                  <span>Full code compliance and permit handling included</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-[#E07B00] mr-2 mt-0.5 flex-shrink-0" />
                  <span>Responsive service from a local, Vacaville-based team</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Services Grid */}
      <Section background="surface" id="services">
        <div className="text-center mb-12">
          <h2 className="mb-4">Our Electrical Services</h2>
          <p className="text-lg text-[#555555] max-w-2xl mx-auto">
            Comprehensive electrical solutions for commercial, industrial, multifamily, and residential
            projects across Northern California.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} href={service.href} className="text-center">
                <Icon className="h-12 w-12 text-[#E07B00] mx-auto mb-4" />
                <h3 className="text-xl mb-3">{service.title}</h3>
                <p className="text-[#555555] mb-3">{service.description}</p>
                <p className="text-sm text-[#E07B00] font-semibold italic">{service.whoFor}</p>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Why Choose Section */}
      <Section background="white" id="why-choose">
        <div className="text-center mb-12">
          <h2 className="mb-4">Why Choose Cordoza Electric</h2>
          <p className="text-lg text-[#555555] max-w-2xl mx-auto">
            Trusted by general contractors, property managers, and homeowners throughout Northern California.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="text-center">
            <div className="bg-[#E07B00]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="h-8 w-8 text-[#E07B00]" />
            </div>
            <h3 className="text-2xl mb-3">Licensed & Insured</h3>
            <p className="text-[#555555]">
              C10 electrical contractor license #961512, fully insured, and bonded. We handle all permits and
              inspections to ensure code compliance on every project.
            </p>
          </div>
          <div className="text-center">
            <div className="bg-[#E07B00]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-[#E07B00]" />
            </div>
            <h3 className="text-2xl mb-3">20+ Years Experience</h3>
            <p className="text-[#555555]">
              Two decades of electrical expertise across commercial, industrial, and residential sectors. We
              bring proven problem-solving and efficient project execution to every job.
            </p>
          </div>
          <div className="text-center">
            <div className="bg-[#E07B00]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="h-8 w-8 text-[#E07B00]" />
            </div>
            <h3 className="text-2xl mb-3">Northern California Based</h3>
            <p className="text-[#555555]">
              Headquartered in Vacaville, we serve the entire Northern California region with fast response
              times and local knowledge of regional building codes and requirements.
            </p>
          </div>
        </div>
        
        {/* Credentials Badge Row */}
        <div className="flex flex-wrap justify-center gap-6 pt-8 border-t border-gray-200">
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
      </Section>

      {/* Design-Build Section */}
      <Section background="dark" id="design-build">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="mb-6 text-[#1A1A1A]">Design-Build Electrical Services</h2>
            <p className="text-[#1A1A1A] text-lg mb-6 leading-relaxed">
              From initial concept to final installation, Cordoza Electric offers comprehensive design-build
              electrical services. We work directly with architects, engineers, and general contractors to
              deliver integrated electrical solutions that meet project specifications, timelines, and budgets.
            </p>
            <p className="text-[#1A1A1A] text-lg mb-6 leading-relaxed">
              Our design-build approach streamlines the electrical planning and execution process, reducing
              coordination delays and ensuring seamless project delivery for commercial, industrial, and
              multifamily developments across Northern California.
            </p>
            <Button variant="primary" href="/services">
              View All Services
            </Button>
          </div>
          <div className="relative aspect-video rounded-md overflow-hidden shadow-lg">
            <Image
              src="https://cdn.abacus.ai/images/008e3eb5-f5a7-45d1-a7bb-9634560ece6c.png"
              alt="Design-build electrical project showing detailed planning and installation in modern construction site"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </Section>

      {/* Representative Projects */}
      <Section background="white">
        <div className="text-center mb-12">
          <h2 className="mb-4">Representative Projects</h2>
          <p className="text-lg text-[#555555] max-w-2xl mx-auto">
            Recent electrical projects across Northern California, from commercial tenant improvements to
            industrial installations.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Card key={index} hover={false}>
              <h3 className="text-xl mb-2">{project.type}</h3>
              <p className="text-[#E07B00] font-semibold mb-3">{project.location}</p>
              <p className="text-[#555555]">{project.outcome}</p>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button variant="primary" href="/contact">
            Request Your Bid
          </Button>
        </div>
      </Section>

      {/* CTA Banner */}
      <Section background="surface">
        <div className="relative bg-[#1A1A1A] rounded-lg overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-20">
            <Image
              src="https://images.ctfassets.net/seqn6hyrh7p7/3grjcJXEd1sjHh2cAHTAtQ/72aa3b343571de714d6eadc46f30c6ef/0_0-75_3.jpeg?w=1500&h=789&fl=progressive&q=70&fm=jpg"
              alt="Electrical contractor background"
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
          </div>
          <div className="relative z-10 py-16 px-8 text-center">
            <h2 className="text-white mb-6">Ready to Start Your Electrical Project?</h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Get a fast, competitive quote from Northern California’s trusted electrical contractor.
              Licensed, insured, and ready to deliver.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" href="/contact">
                Request Your Bid
              </Button>
              <Button variant="ghost" href="tel:7074003219">
                Call 707-400-3219
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
