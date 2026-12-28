import Layout from '../components/Layout';
import Hero from '../components/Hero';
import FamilyCare from '../components/FamilyCare';
import BilingualCare from '../components/BilingualCare';
import HowItWorks from '../components/HowItWorks';
import Treatments from '../components/Treatments';
import ContactForm from '../components/ContactForm';
import Testimonials from '../components/Testimonials';
import DoctoraliaWidget from '../components/DoctoraliaWidget';
import FAQ from '../components/FAQ';
import Closer from '../components/Closer';

export default function HomePage() {
  return (
    <Layout
      title="Ortopedista en Medellín | Dr. Guillermo Rodríguez"
      description="Ortopedista en Medellín con 30+ años de experiencia. PRP, viscosuplementación e infiltraciones ecoguiadas. Agenda tu cita hoy."
    >
      <Hero />
      <FamilyCare />
      <BilingualCare />
      <HowItWorks />
      <Treatments />
      <ContactForm />
      <Testimonials />
      <DoctoraliaWidget />
      <FAQ />
      <Closer />
    </Layout>
  );
}
