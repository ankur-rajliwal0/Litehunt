import ContactForm from "../Components/ContactForm";
import ContactHero from "../Components/ContactHero";
import SEO from "../Components/SEO";

const Contact = () => {
  return (
    <>
      <SEO
        title="Contact LiteHuntTech | Let's Build Your Next Website"
        description="Get in touch with LiteHuntTech for professional website development, React applications, landing pages and custom digital solutions."
        keywords="contact LiteHuntTech, hire React developer, website developer contact, web development company, custom website"
        url="https://litehunttech.online/contact"
      />
      <ContactHero />
      <ContactForm />
    </>
  );
};

export default Contact;
