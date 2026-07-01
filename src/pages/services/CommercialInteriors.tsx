import { services } from '../../data/services';
import ServicePageTemplate from '../../components/ServicePageTemplate';

const service = services.find(s => s.id === 'commercial-interiors')!;

const faqs = [
  {
    q: 'What types of tenant improvements do you perform?',
    a: 'We deliver tenant improvements across office, retail, restaurant, medical, and warehouse categories — from full floor build-outs to targeted space upgrades. We work with both first-generation (raw shell) and second-generation (previously built-out) commercial spaces.',
  },
  {
    q: 'Can you work in an occupied building?',
    a: 'Yes. We regularly perform phased renovations in occupied commercial buildings, implementing construction phasing plans, dust control, noise scheduling, and tenant coordination to minimize disruption to ongoing business operations.',
  },
  {
    q: 'Do you coordinate with the landlord and property manager?',
    a: 'Absolutely. We are experienced working within landlord tenant improvement programs, understanding lease requirements, and coordinating with property management for building system access, signage, and work rule compliance.',
  },
  {
    q: 'How long does a commercial interior renovation take?',
    a: 'Timeline varies widely based on scope and complexity. A straightforward office renovation of 2,000–5,000 SF typically ranges from 6–12 weeks. Larger tenant improvements of 10,000+ SF may run 3–6 months. We provide detailed schedules at the pre-construction phase.',
  },
];

export default function CommercialInteriors() {
  return <ServicePageTemplate service={service} faqs={faqs} />;
}
