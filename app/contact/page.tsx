import { Contact2 } from "@/components/contact-2";
import NavigationMenu from "@/components/Navbar";

export default function Contact() {
  return (
    <>
      <NavigationMenu /> 
      <Contact2
        title="Contact Us"
        description="We are available for questions, feedback, or collaboration opportunities. Let us know how we can help!"
        phone="(123) 34567890"
        email="email@example.com"
        web={{ label: "shadcnblocks.com", url: "https://shadcnblocks.com" }}
      />
    </>
  );
}
