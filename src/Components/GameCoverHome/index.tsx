import { GameData } from "@/utils/types/game";
import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { IoIosArrowDropright } from "react-icons/io";

async function GetGame() {
  "use cache";
  cacheLife("seconds");

  try {
    const gameData = await fetch(
      `${process.env.NEXT_API_URL}/next-api/?api=game_day`,
    );
    return gameData.json();
  } catch (error) {
    throw new Error("Falied to fetch data");
  }
}

export default async function GameCoverHome() {
  const gameData: GameData = await GetGame();

  return (
    <Link href={`/game/${gameData.id}`} className="w-full">
      <div className=" rounded-lg h-90  relative overflow-hidden">
        <Image
          src={gameData.image_url}
          alt={gameData.title}
          fill
          className="object-cover object-top "
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          quality={100}
          loading="eager"
        />
        <div className="absolute left-0 top-0 w-full h-full bg-linear-to-t from-black flex items-end px-8 py-5 text-white">
          <div className="flex gap-2 items-center z-10">
            <span className="font-bold text-lg">{gameData.title}</span>
            <IoIosArrowDropright size={30} />
          </div>
        </div>
      </div>
    </Link>
  );
}
