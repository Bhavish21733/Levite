import { services } from '../../data/services';
import ServicePageTemplate from '../../components/ServicePageTemplate';

const service = services.find(s => s.id === 'design-to-build')!;

const faqs = [
  {
    q: 'What is Design-to-Build and how does it differ from traditional construction?',
    a: 'Design-to-Build integrates architectural design, engineering, permitting, budgeting, and construction under one accountable team and one contract. Traditional design-bid-build separates design (architect) and construction (contractor) into competing entities with separate contracts, which frequently causes cost overruns, schedule delays, and scope gaps.',
  },
  {
    q: 'How does the budgeting process work in a Design-to-Build delivery?',
    a: 'Because our team handles both design and construction, we develop and validate the project budget in real time as design decisions are made. This means you see the cost implications of every design choice before it\'s committed — not after the project goes to bid.',
  },
  {
    q: 'Who manages the permits in a Design-to-Build project?',
    a: 'Levite Commercial Group coordinates all permit submissions, agency responses, and approvals through our internal process. You are kept informed at each milestone, but you do not need to manage the permitting process yourself.',
  },
  {
    q: 'Can you serve as the owner\'s representative on larger projects?',
    a: 'Yes. In addition to full Design-to-Build delivery, we can serve in an Owner Representation capacity on projects where a third-party design team is already engaged — providing construction management, budget oversight, and schedule control on your behalf.',
  },
];

export default function DesignToBuild() {
  return <ServicePageTemplate service={service} faqs={faqs} />;
}
