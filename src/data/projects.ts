/* NOTE FOR CLIENT: All project names, descriptions, and images below are
   placeholder content. Replace with actual project photography and details
   once client-approved assets are provided. */

export interface Project {
  id: string;
  title: string;
  location: string;
  type: string;
  industry: string;
  image: string;
  description: string;
  size?: string;
  year?: string;
}

export const projects: Project[] = [
  {
    id: 'proj-01',
    title: 'Corporate Headquarters Renovation',
    location: 'Bellevue, WA',
    type: 'Tenant Improvement',
    industry: 'Office',
    image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Full-floor tenant improvement for a technology company headquarters, including executive offices, open collaboration zones, conference suite, and full AV integration.',
    size: '18,500 SF',
    year: '2024',
  },
  {
    id: 'proj-02',
    title: 'Fast-Casual Restaurant Build-Out',
    location: 'Seattle, WA',
    type: 'Restaurant Build-Out',
    industry: 'Restaurant',
    image: 'https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Ground-up interior construction for a fast-casual restaurant concept including full commercial kitchen, dining room, and exterior storefront improvements.',
    size: '3,200 SF',
    year: '2024',
  },
  {
    id: 'proj-03',
    title: 'Mission-Critical Server Room',
    location: 'Redmond, WA',
    type: 'Technology Infrastructure',
    industry: 'Technology',
    image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Precision build-out of a dedicated server room with structured cabling coordination, raised flooring, redundant power infrastructure, and advanced access control.',
    size: '4,800 SF',
    year: '2024',
  },
  {
    id: 'proj-04',
    title: 'Retail Store Renovation',
    location: 'Kirkland, WA',
    type: 'Retail Renovation',
    industry: 'Retail',
    image: 'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Complete interior renovation of a regional retail brand location, including new flooring, lighting, display systems, fitting rooms, and storefront improvements.',
    size: '5,600 SF',
    year: '2023',
  },
  {
    id: 'proj-05',
    title: 'ADA Accessibility Upgrade',
    location: 'Seattle, WA',
    type: 'ADA Compliance',
    industry: 'Office',
    image: 'https://images.pexels.com/photos/6195274/pexels-photo-6195274.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Comprehensive ADA compliance project for a multi-tenant office building, including restroom renovations, entrance modifications, accessible route improvements, and signage.',
    year: '2023',
  },
  {
    id: 'proj-06',
    title: 'Commercial Building Facade Modernization',
    location: 'Renton, WA',
    type: 'Building Improvement',
    industry: 'Property Management',
    image: 'https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Exterior envelope modernization for a 1990s-era commercial office building, including new storefront glazing, cladding, canopy, and improved site circulation.',
    size: '42,000 SF building',
    year: '2023',
  },
  {
    id: 'proj-07',
    title: 'Ground-Up Professional Services Office',
    location: 'Sammamish, WA',
    type: 'Ground-Up Construction',
    industry: 'Office',
    image: 'https://images.pexels.com/photos/534216/pexels-photo-534216.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Design-to-Build delivery of a single-story professional services office building from feasibility through certificate of occupancy.',
    size: '8,200 SF',
    year: '2022',
  },
  {
    id: 'proj-08',
    title: 'Emergency Water Damage Stabilization',
    location: 'Seattle, WA',
    type: 'Emergency Response',
    industry: 'Retail',
    image: 'https://images.pexels.com/photos/280221/pexels-photo-280221.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Same-day emergency mobilization for a retail tenant experiencing significant water intrusion, including temporary protection, damage assessment, and phased restoration.',
    year: '2022',
  },
  {
    id: 'proj-09',
    title: 'Hotel Common Area Renovation',
    location: 'Bellevue, WA',
    type: 'Hospitality Renovation',
    industry: 'Hospitality',
    image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Renovation of lobby, elevator lobbies, corridors, and fitness center for a mid-scale hotel property, completed in phases to maintain guest operations.',
    year: '2022',
  },
  {
    id: 'proj-10',
    title: 'Technology Campus Tenant Improvement',
    location: 'Redmond, WA',
    type: 'Tenant Improvement',
    industry: 'Technology',
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Large-scale tenant improvement for a software company expanding its Redmond campus footprint, featuring collaborative workspaces, infrastructure upgrades, and branded environments.',
    size: '32,000 SF',
    year: '2021',
  },
];

export const projectTypes = ['All', 'Tenant Improvement', 'Restaurant Build-Out', 'Technology Infrastructure', 'Retail Renovation', 'ADA Compliance', 'Building Improvement', 'Ground-Up Construction', 'Emergency Response', 'Hospitality Renovation'];
export const projectIndustries = ['All', 'Office', 'Restaurant', 'Technology', 'Retail', 'Property Management', 'Hospitality'];
