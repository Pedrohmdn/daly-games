import Container from "@/Components/Container";
import GameCard from "@/Components/GameCard";
import SearchForm from "@/Components/SearchForm";
import { GameData } from "@/utils/types/game";

import { Suspense } from "react";

async function getGame(title: string) {
  try {
    const decode = decodeURI(title);
    const response = await fetch(
      `${process.env.NEXT_API_URL}/next-api/?api=game&title=${decode}`,
    );
    return response.json();
  } catch (error) {
    return null;
  }
}

async function Result({ params }: { params: Promise<{ title: string }> }) {
  const {title} = await params;
  const games: GameData[] | null = await getGame(title);

  if (!games) {
    return (
      <Container>
        <p className="text-lg font-medium">Esse Jogo não foi encontrado!</p>
      </Container>
    );
  }

  return (
    <section>
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-x-10 gap-y-6">
          {games.map((game) => (
            <GameCard game={game} key={game.id} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default function Search({
  params,
}: {
  params: Promise<{ title: string }>;
}) {
  return (
    <main>
      <div className="mb-6">
        <Container>
          <SearchForm />
          <h2 className="font-bold text-2xl  mt-12">
            Veja o que encontramos na nossa base:
          </h2>
        </Container>
      </div>
      <Suspense>
        <Result params={params} />
      </Suspense>
    </main>
  );
}
