import { services } from '../../data/services';
import ServicePageTemplate from '../../components/ServicePageTemplate';

const service = services.find(s => s.id === 'commercial-construction')!;

const faqs = [
  {
    q: 'What types of commercial construction projects do you take on?',
    a: 'We handle ground-up construction, building additions, structural modifications, and large-scale interior build-outs for office, retail, restaurant, industrial, and mixed-use commercial projects. We work with developers, owner-operators, and investors throughout King County.',
  },
  {
    q: 'Can you perform construction management on developer projects?',
    a: 'Yes. We offer construction management services for developers and investors who need professional oversight of the construction process without serving as the general contractor of record. This includes schedule management, budget control, subcontractor oversight, and quality management.',
  },
  {
    q: 'How do you handle structural modifications?',
    a: 'Structural modifications require engineering review and permitting. We coordinate with licensed structural engineers, prepare permit documentation, and execute the work under the required inspections — managing the process from engineering through final inspection.',
  },
];

export default function CommercialConstruction() {
  return <ServicePageTemplate service={service} faqs={faqs} />;
}
