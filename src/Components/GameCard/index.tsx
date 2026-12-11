import { GameData } from "@/utils/types/game";
import Image from "next/image";
import Link from "next/link";
import { IoIosArrowDropright } from "react-icons/io";

export default function GameCard({ game }: { game: GameData }) {
  return (
    <Link href={`/game/${game.id}`}>
      <div className="bg-slate-200 rounded-lg flex flex-col p-3 gap-4">
        <div className="relative h-57 rounded-lg overflow-hidden transition-transform hover:scale-105">
          <Image
            src={game.image_url}
            alt={game.title}
            fill
            className="object-cover"
            quality={100}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="flex justify-between items-center gap-3">
          <span className="font-bold text-sm truncate  ">{game.title}</span>
          <IoIosArrowDropright size={30} />
        </div>
      </div>
    </Link>
  );
}
