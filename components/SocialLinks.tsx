import { FaCamera, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { SiLetterboxd } from "react-icons/si";
import { profile } from "@/data/profile";

const { links } = profile;

const socials = [
  { label: "GitHub", href: links.github, Icon: FaGithub },
  { label: "Instagram", href: links.instagram, Icon: FaInstagram },
  { label: "LinkedIn", href: links.linkedin, Icon: FaLinkedinIn },
  { label: "Shutterstock", href: links.shutterstock, Icon: FaCamera },
  { label: "Letterboxd", href: links.letterboxd, Icon: SiLetterboxd },
].filter((social) => social.href);

export default function SocialLinks() {
  return (
    <nav aria-label="Social media" className="flex flex-wrap gap-3">
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className="flex size-12 items-center justify-center rounded-full border border-neutral-900 bg-white text-xl transition-colors hover:border-orange-600 hover:bg-orange-600 hover:text-white"
        >
          <Icon aria-hidden />
        </a>
      ))}
    </nav>
  );
}