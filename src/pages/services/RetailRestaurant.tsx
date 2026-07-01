import { services } from '../../data/services';
import ServicePageTemplate from '../../components/ServicePageTemplate';

const service = services.find(s => s.id === 'retail-restaurant')!;

const faqs = [
  {
    q: 'What does a restaurant build-out typically include?',
    a: 'A restaurant build-out typically includes partition framing and drywall, flooring and ceiling systems, commercial kitchen coordination (equipment rough-ins, hood exhaust, grease traps), plumbing, HVAC, electrical, lighting, finishes, and tenant signage rough-in. We coordinate all trades through a single construction manager.',
  },
  {
    q: 'Can you work under a landlord-imposed deadline?',
    a: 'Yes. We understand the urgency of grand opening dates and work within lease commencement deadlines. Our pre-construction planning process identifies long-lead items early so we can maintain the schedule throughout construction.',
  },
  {
    q: 'Do you coordinate health department and fire marshal inspections?',
    a: 'Yes. We manage inspection scheduling with all relevant agencies, including the health department, fire marshal, building department, and utility providers — ensuring your space reaches certificate of occupancy on schedule.',
  },
];

export default function RetailRestaurant() {
  return <ServicePageTemplate service={service} faqs={faqs} />;
}
