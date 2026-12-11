import { GameData } from "@/utils/types/game";
import { cacheLife } from "next/cache";
import GameCard from "../GameCard";

async function getGames() {
  "use cache";
  cacheLife("hours");

  try {
    const response = await fetch(
      `${process.env.NEXT_API_URL}/next-api/?api=games`,
    );
    return response.json();
  } catch (error) {
    throw new Error("Falied to fetch data");
  }
}

export default async function GamesList() {
  const games: GameData[] = await getGames();
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-x-10 gap-y-6">
      {games.map((game) => (
        <GameCard game={game} key={game.id} />
      ))}
    </div>
  );
}
