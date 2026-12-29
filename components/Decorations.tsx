import {
  FaCamera,
  FaCode,
  FaFilm,
  FaImage,
  FaMugHot,
  FaTerminal,
  FaTicket,
} from "react-icons/fa6";
import { LuAperture } from "react-icons/lu";

// "hidden sm:block" hides an icon on phones to avoid crowding.
export const backgroundIcons = [
  { Icon: FaCode, style: "left-[5%] top-[7%] -rotate-12" },
  { Icon: FaCamera, style: "left-[32%] top-[5%] rotate-12 text-orange-500" },
  { Icon: FaFilm, style: "left-[66%] top-[8%] -rotate-6" },
  { Icon: FaTicket, style: "right-[5%] top-[18%] -rotate-12 text-orange-500" },
  { Icon: FaMugHot, style: "left-[5%] top-1/2 rotate-12 text-orange-500 hidden sm:block" },
  { Icon: FaImage, style: "right-[5%] top-[54%] rotate-6 hidden sm:block" },
  { Icon: FaTerminal, style: "left-[14%] bottom-[7%] rotate-6" },
  { Icon: LuAperture, style: "left-1/2 bottom-[5%] text-orange-500" },
  { Icon: FaCode, style: "right-[10%] bottom-[9%] rotate-12" },
];

export const cardIcons = [
  { Icon: FaCode, style: "left-[8%] top-8 -rotate-12" },
  { Icon: FaCamera, style: "left-[36%] top-10 rotate-12 text-orange-500" },
  { Icon: FaFilm, style: "right-[24%] top-8 -rotate-6" },
  { Icon: LuAperture, style: "right-[7%] top-1/2 text-orange-500 hidden sm:block" },
  { Icon: FaMugHot, style: "left-[9%] bottom-8 rotate-12" },
  { Icon: FaTerminal, style: "left-1/2 bottom-8 rotate-6" },
  { Icon: FaTicket, style: "right-[9%] bottom-9 -rotate-12 text-orange-500" },
];

type DecorationsProps = {
  icons: typeof backgroundIcons;
};

export default function Decorations({ icons }: DecorationsProps) {
  return (
    <div aria-hidden className="pointer-events-none text-2xl text-stone-300">
      {icons.map(({ Icon, style }) => (
        <Icon key={style} className={`absolute ${style}`} />
      ))}
    </div>
  );
}