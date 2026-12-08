import { siteLinks } from "../../config/links";
import WoodlandDivider from "../Shared/WoodlandDivider/WoodlandDivider";
import {
  ContactSection, ContactInner, Title, Description,
  ContactOptions, SecondaryContact, OptionTitle, PrimaryContact,
} from "./Contact.styles";

export default function Contact() {
  return (
    <ContactSection id="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <ContactInner>
        <WoodlandDivider />
        <Title id="contact-title">A little magic, made for you</Title>
        <Description>
          Tell me what kind of creature you’re imagining. If one in the
          gallery inspired you, you can send me the photo.
        </Description>
        <ContactOptions aria-label="Contact Sandy">
          <PrimaryContact
            href={`mailto:${siteLinks.email}?subject=${encodeURIComponent("Custom woodland creature inquiry")}`}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
              <path d="m3.5 6 8.5 7 8.5-7" />
            </svg>
            <OptionTitle>Ask about a custom creature</OptionTitle>
          </PrimaryContact>
          <SecondaryContact
            href={siteLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            <OptionTitle>Instagram</OptionTitle>
          </SecondaryContact>
        </ContactOptions>
      </ContactInner>
    </ContactSection>
  );
}
