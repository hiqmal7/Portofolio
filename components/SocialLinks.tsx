import { FaCamera, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa6";
import { SiLetterboxd } from "react-icons/si";
import { profile } from "@/data/profile";

const { links } = profile;

const socials = [
  { label: "Instagram", href: links.instagram, Icon: FaInstagram },
  { label: "GitHub", href: links.github, Icon: FaGithub },
  { label: "LinkedIn", href: links.linkedin, Icon: FaLinkedin },
  { label: "Shutterstock", href: links.shutterstock, Icon: FaCamera },
  { label: "Letterboxd", href: links.letterboxd, Icon: SiLetterboxd },
].filter((social) => social.href);

export default function SocialLinks() {
  return (
    <nav
      aria-label="Social media"
      className="animate-enter flex flex-col gap-4 [animation-delay:600ms] sm:flex-row sm:flex-wrap"
    >
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 font-bold transition hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-forest"
        >
          <Icon aria-hidden />
          {label}
        </a>
      ))}
    </nav>
  );
}