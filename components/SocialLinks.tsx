import {
  FaCamera,
  FaEnvelope,
  FaFilm,
  FaGithub,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa6";
import { profile } from "@/data/profile";

const { links } = profile;

const socials = [
  { label: "GitHub", href: links.github, Icon: FaGithub },
  { label: "Instagram", href: links.instagram, Icon: FaInstagram },
  { label: "LinkedIn", href: links.linkedin, Icon: FaLinkedin },
  { label: "Shutterstock", href: links.shutterstock, Icon: FaCamera },
  { label: "Letterboxd", href: links.letterboxd, Icon: FaFilm },
].filter((social) => social.href);

export default function SocialLinks() {
  return (
    <nav aria-label="Social media" className="flex flex-wrap gap-2">
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className="flex size-9 items-center justify-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent"
        >
          <Icon aria-hidden />
        </a>
      ))}
    </nav>
  );
}