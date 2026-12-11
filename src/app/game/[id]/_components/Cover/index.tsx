import { GameData } from "@/utils/types/game";
import Image from "next/image";

export default function Cover({ game }: { game: GameData }) {
  return (
    <div className=" h-90  relative overflow-hidden -mt-5">
      <Image
        src={game.image_url}
        alt={game.title}
        fill
        className="object-cover object-top "
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        quality={100}
        loading="eager"
      />

      <div className="absolute right-0 top-0 w-full h-full bg-black opacity-60"></div>
    </div>
  );
}
