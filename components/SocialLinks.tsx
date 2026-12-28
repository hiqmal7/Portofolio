import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa6";
import { profile } from "@/data/profile";

const socials = [
  { label: "github", href: profile.links.github, Icon: FaGithub },
  { label: "instagram", href: profile.links.instagram, Icon: FaInstagram },
  { label: "linkedin", href: profile.links.linkedin, Icon: FaLinkedin },
].filter((social) => social.href);

export default function SocialLinks() {
  return (
    <nav aria-label="Social media" className="flex flex-col gap-3 sm:flex-row">
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-lg border border-blue-500 px-5 py-3 text-blue-200 transition-colors hover:bg-blue-400 hover:text-slate-900"
        >
          <Icon aria-hidden />
          {label}
        </a>
      ))}
    </nav>
  );
}