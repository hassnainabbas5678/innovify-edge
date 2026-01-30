import Hero from "../components/Hero";
import ServicesGrid from "../components/ServicesGrid";
import PortfolioGrid from "../components/PortfolioGrid";
import ProcessSteps from "../components/ProcessSteps";
import TechStack from "../components/TechStack";
import Testimonials from "../components/Testimonials";
import ContactForm from "../components/ContactForm";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <PortfolioGrid />
      <ProcessSteps />
      <TechStack />
      <Testimonials />
      <ContactForm />
    </>
  );
}
