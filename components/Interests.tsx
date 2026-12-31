import { FaCamera, FaCode, FaFilm } from "react-icons/fa6";
import { profile } from "@/data/profile";

const icons = [FaCode, FaCamera, FaFilm];

export default function Interests() {
  return (
    <ul className="flex flex-col justify-center divide-y divide-line border-t border-line px-6 py-6 md:border-t-0 md:border-l">
      {profile.interests.map(({ title, tags }, index) => {
        const Icon = icons[index];
        return (
          <li key={title} className="py-4">
            <div className="flex items-center justify-between font-mono text-xs uppercase">
              <h2>
                <span className="text-muted">0{index + 1} / </span>
                {title}
              </h2>
              <Icon aria-hidden />
            </div>
            <p className="mt-2 inline-block rounded-full border border-line px-3 py-0.5 text-xs text-muted">
              {tags.join(" · ")}
            </p>
          </li>
        );
      })}
    </ul>
  );
}