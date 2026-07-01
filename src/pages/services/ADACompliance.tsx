import { services } from '../../data/services';
import ServicePageTemplate from '../../components/ServicePageTemplate';

const service = services.find(s => s.id === 'ada-compliance')!;

const faqs = [
  {
    q: 'How do you assess ADA compliance needs for my property?',
    a: 'We conduct a site walk-through to identify accessibility barriers, compare findings against current ADA Standards for Accessible Design, and develop a prioritized improvement plan with construction cost estimates. This assessment is included in our pre-construction services.',
  },
  {
    q: 'Is ADA compliance required for existing buildings?',
    a: 'Yes, under the ADA, existing facilities must remove architectural barriers where it is "readily achievable." Additionally, any renovation work triggers compliance requirements for the altered elements and a path of travel to the altered area. We help you understand your specific obligations.',
  },
  {
    q: 'Can ADA improvements be completed in phases?',
    a: 'Absolutely. We work with clients to develop phased ADA improvement programs that distribute cost over time while prioritizing the highest-impact accessibility improvements first.',
  },
  {
    q: 'Do you pull permits for ADA work?',
    a: 'Yes. ADA restroom renovations, ramp construction, and entrance modifications typically require permits. We manage the full permitting process as part of our ADA compliance services.',
  },
];

export default function ADACompliance() {
  return <ServicePageTemplate service={service} faqs={faqs} />;
}
