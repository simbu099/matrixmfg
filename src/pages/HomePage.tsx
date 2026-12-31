import AboutSection from '../components/AboutSection';
import ContactSection from '../components/ContactSection';
import HeroSection from '../components/HeroSection';
import Layout from '../components/Layout';
import ProcessOvalOrbit from '../components/ProcessOvalOrbit';
import ProductsSection from '../components/ProductsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import WhyChooseSection from '../components/WhyChooseSection';

export default function HomePage() {
  return (
    <Layout>
      <>
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <ProcessOvalOrbit />
        <WhyChooseSection />
        <TestimonialsSection />
        <ContactSection />
      </>
    </Layout>
  );
}
