import { useEffect } from 'react';
import { RouterProvider, useRouter, Link } from './router';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import IntroAnimation from './components/IntroAnimation';
import Home from './pages/Home';
import Services from './pages/Services';
import DesignToBuild from './pages/services/DesignToBuild';
import CommercialInteriors from './pages/services/CommercialInteriors';
import BuildingImprovements from './pages/services/BuildingImprovements';
import RetailRestaurant from './pages/services/RetailRestaurant';
import ADACompliance from './pages/services/ADACompliance';
import CommercialConstruction from './pages/services/CommercialConstruction';
import TechnologyInfrastructure from './pages/services/TechnologyInfrastructure';
import EmergencyResponse from './pages/services/EmergencyResponse';
import Markets from './pages/Markets';
import Projects from './pages/Projects';
import Company from './pages/Company';
import Careers from './pages/Careers';
import TradePartners from './pages/TradePartners';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

function NotFound() {
  return (
    <div style={{ background: 'var(--bg-base)', paddingTop: 72, minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div>
        <p style={{ fontSize: 80, fontWeight: 800, color: 'rgba(255,255,255,0.05)', lineHeight: 1 }}>404</p>
        <h1 style={{ fontSize: 32, fontWeight: 700, color: '#fff', marginTop: -16 }}>Page not found</h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: 12 }}>The page you're looking for doesn't exist.</p>
        <Link to="/" style={{ display: 'inline-block', marginTop: 24, padding: '12px 28px', background: 'var(--accent-700)', color: '#fff', textDecoration: 'none', fontSize: 13, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Back to Home
        </Link>
      </div>
    </div>
  );
}

function PageRenderer() {
  const { pathname } = useRouter();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  switch (pathname) {
    case '/':
    case '':
      return <Home />;
    case '/services':
      return <Services />;
    case '/services/design-to-build':
      return <DesignToBuild />;
    case '/services/commercial-interiors':
      return <CommercialInteriors />;
    case '/services/building-improvements':
      return <BuildingImprovements />;
    case '/services/retail-restaurant':
      return <RetailRestaurant />;
    case '/services/ada-compliance':
      return <ADACompliance />;
    case '/services/commercial-construction':
      return <CommercialConstruction />;
    case '/services/technology-infrastructure':
      return <TechnologyInfrastructure />;
    case '/services/emergency-response':
      return <EmergencyResponse />;
    case '/markets':
      return <Markets />;
    case '/projects':
      return <Projects />;
    case '/company':
      return <Company />;
    case '/company/careers':
      return <Careers />;
    case '/trade-partners':
      return <TradePartners />;
    case '/contact':
      return <Contact />;
    case '/privacy':
      return <Privacy />;
    case '/terms':
      return <Terms />;
    default:
      return <NotFound />;
  }
}

function AppLayout() {
  return (
    <>
      <IntroAnimation />
      <Navigation />
      <main>
        <PageRenderer />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppLayout />
    </RouterProvider>
  );
}
