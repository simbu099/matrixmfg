import { assetUrl } from '../../utils/assetUrl';
export interface NavItem {
  label: string;
  to: string;
  children?: { label: string; to: string }[];
}

export interface ProductItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  spec: string;
  to: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  image: string;
  summary: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  image: string;
}

export const SITE_INFO = {
  brand: 'MatrixMFG',
  tagline: 'Manufacturing Excellence',
  phone: '+91 98765 43210',
  email: 'info@matrixmfg.com',
  location: 'Chennai, Tamil Nadu',
  footerNote: 'Driving innovation, delivering quality and building a sustainable future.',
  copyright: 'Â© 2026 MatrixMFG. All Rights Reserved.',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  {
    label: 'Products',
    to: '/products',
    children: [
      { label: 'Plastic Products', to: '/products#plastic' },
      { label: 'Metal Products', to: '/products#metal' },
      { label: 'Industrial Components', to: '/products#industrial' },
      { label: 'Custom Fabrication', to: '/products#custom' },
    ],
  },
  {
    label: 'Manufacturing',
    to: '/manufacturing',
    children: [
      { label: '4-Step Process', to: '/manufacturing#process' },
      { label: 'Machinery & Capacity', to: '/manufacturing#capacity' },
      { label: '3D Factory View', to: '/manufacturing#factory-3d' },
    ],
  },
  { label: 'Quality', to: '/quality' },
  { label: 'Sustainability', to: '/sustainability' },
  { label: 'Contact Us', to: '/contact' },
];

export const HERO_SLIDES = [
  {
    badge: 'Innovating for a Better Tomorrow',
    titlePrefix: 'Global Manufacturing Solutions for a',
    titleHighlight: 'Smarter Future',
    description:
      'Delivering high-quality products with advanced technology and sustainable practices.',
    image: assetUrl('images/hero-factory.png'),
  },
  {
    badge: 'Precision Engineering at Scale',
    titlePrefix: 'Industrial Components Built for',
    titleHighlight: 'Peak Reliability',
    description:
      'ISO-aligned workflows, automated lines, and strict inspection from raw feed to dispatch.',
    image: assetUrl('images/about-building.png'),
  },
  {
    badge: 'Low-Impact Industrial Growth',
    titlePrefix: 'Sustainable Production for',
    titleHighlight: 'Global Buyers',
    description:
      'Recyclable polymers, energy-conscious machining, and dependable lead times.',
    image: assetUrl('images/contact-bg.png'),
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'plastic',
    title: 'Plastic Products',
    subtitle: 'Durable & Reliable',
    image: assetUrl('images/product-plastic.png'),
    spec: 'High-grade injection-molded resins and industrial enclosures.',
    to: '/products#plastic',
  },
  {
    id: 'metal',
    title: 'Metal Products',
    subtitle: 'High Strength',
    image: assetUrl('images/product-metal.png'),
    spec: 'Extruded rods, bars, and corrosion-resistant structural alloys.',
    to: '/products#metal',
  },
  {
    id: 'industrial',
    title: 'Industrial Components',
    subtitle: 'Precision Engineered',
    image: assetUrl('images/product-industrial.png'),
    spec: 'CNC-machined housings and tight-tolerance assemblies.',
    to: '/products#industrial',
  },
  {
    id: 'custom',
    title: 'Custom Fabrication',
    subtitle: 'Tailored Solutions',
    image: assetUrl('images/product-custom.png'),
    spec: 'Short-run tooling, color matching, and OEM contract builds.',
    to: '/products#custom',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Raw Materials',
    image: assetUrl('images/process-raw.png'),
    summary: 'Verified polymers and alloys audited on arrival.',
  },
  {
    step: '02',
    title: 'Processing',
    image: assetUrl('images/process-processing.png'),
    summary: 'Automated molding, forming, and precision machining.',
  },
  {
    step: '03',
    title: 'Quality Check',
    image: assetUrl('images/process-quality.png'),
    summary: 'Dimensional, stress, and batch compliance testing.',
  },
  {
    step: '04',
    title: 'Final Products',
    image: assetUrl('images/process-final.png'),
    summary: 'Protected export packaging and on-schedule dispatch.',
  },
];

export const STATS = [
  { value: 500, suffix: '+', label: 'Happy Clients' },
  { value: 99, suffix: '%', label: 'Quality Assurance' },
  { value: 1000, suffix: '+', label: 'Products Delivered' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Rajesh Kumar',
    role: 'Procurement Manager',
    quote:
      'MatrixMFG delivers exceptional quality and support. A reliable partner for our business.',
    image: assetUrl('images/client-rajesh.png'),
  },
  {
    name: 'Priya Sharma',
    role: 'Operations Head',
    quote: 'Innovative solutions and on-time delivery. Highly recommended!',
    image: assetUrl('images/client-priya.png'),
  },
  {
    name: 'David Wilson',
    role: 'Global Buyer',
    quote: 'Outstanding service and professional approach.',
    image: assetUrl('images/client-david.png'),
  },
];
