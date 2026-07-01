export interface Market {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  relatedServices: string[];
}

export const markets: Market[] = [
  {
    id: 'technology',
    slug: '/markets/technology',
    title: 'Technology',
    description: 'Data centers, AI facilities, server rooms, and technology campus improvements for Seattle\'s growing tech sector.',
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
    relatedServices: ['Technology Infrastructure', 'Commercial Interiors & Renovations'],
  },
  {
    id: 'office',
    slug: '/markets/office',
    title: 'Office',
    description: 'Tenant improvements, full office renovations, and corporate interior build-outs for professional environments.',
    image: 'https://images.pexels.com/photos/5816297/pexels-photo-5816297.jpeg?auto=compress&cs=tinysrgb&w=800',
    relatedServices: ['Commercial Interiors & Renovations', 'Design-to-Build'],
  },
  {
    id: 'retail',
    slug: '/markets/retail',
    title: 'Retail',
    description: 'Retail store build-outs, storefront upgrades, and full interior renovations from lease signing through grand opening.',
    image: 'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=800',
    relatedServices: ['Retail, Restaurant & Hospitality', 'Commercial Building Improvements'],
  },
  {
    id: 'restaurant',
    slug: '/markets/restaurant',
    title: 'Restaurant',
    description: 'Restaurant construction and renovation from concept through certificate of occupancy, including commercial kitchen build-outs.',
    image: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=800',
    relatedServices: ['Retail, Restaurant & Hospitality', 'Commercial Interiors & Renovations'],
  },
  {
    id: 'hospitality',
    slug: '/markets/hospitality',
    title: 'Hospitality',
    description: 'Hotel improvements, lobby renovations, and hospitality space upgrades that elevate the guest experience.',
    image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
    relatedServices: ['Retail, Restaurant & Hospitality', 'Commercial Building Improvements'],
  },
  {
    id: 'developers',
    slug: '/markets/developers',
    title: 'Developers',
    description: 'Ground-up construction, building additions, and design-to-build delivery for commercial real estate developers.',
    image: 'https://images.pexels.com/photos/1546168/pexels-photo-1546168.jpeg?auto=compress&cs=tinysrgb&w=800',
    relatedServices: ['Commercial Construction & Development', 'Design-to-Build'],
  },
  {
    id: 'property-managers',
    slug: '/markets/property-managers',
    title: 'Property Managers',
    description: 'Tenant improvements, common area upgrades, building modernization, and ADA compliance for managed commercial properties.',
    image: 'https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=800',
    relatedServices: ['Commercial Building Improvements', 'ADA Compliance'],
  },
];
