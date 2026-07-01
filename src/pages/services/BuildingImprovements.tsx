import { services } from '../../data/services';
import ServicePageTemplate from '../../components/ServicePageTemplate';

const service = services.find(s => s.id === 'building-improvements')!;

const faqs = [
  {
    q: 'Can you perform improvements while the building is occupied?',
    a: 'Yes. We specialize in occupied-building improvement programs, using phased construction, noise scheduling, and tenant coordination to complete exterior and interior improvements with minimal disruption to tenants.',
  },
  {
    q: 'Do you handle roofing and waterproofing?',
    a: 'Yes. We coordinate commercial roofing and waterproofing scopes through established trade partners, providing single-point accountability for the full scope of building envelope improvements.',
  },
  {
    q: 'What is building modernization?',
    a: 'Building modernization typically includes updating exterior facade materials, entrances, storefronts, and glazing to improve the building\'s curb appeal, energy performance, and competitive positioning in the market.',
  },
];

export default function BuildingImprovements() {
  return <ServicePageTemplate service={service} faqs={faqs} />;
}
