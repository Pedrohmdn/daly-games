import { GameData } from "@/utils/types/game";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import Cover from "./_components/Cover";
import Container from "@/Components/Container";
import Tag from "./_components/Tag";
import GameCoverHome from "@/Components/GameCoverHome";
import { cacheLife } from "next/cache";
import { Metadata } from "next";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const gameDetail: GameData = await getGameDetail(id);

  if (!gameDetail) {
    return {
      title: "Daly Games - Descubra jogos incríveis.",
    };
  }

  return {
    title: gameDetail.title,
    description: `${gameDetail.description.slice(0, 100)}...`,
    openGraph: {
      title: gameDetail.title,
      images: [gameDetail.image_url],
    },
  };
}

async function getGameDetail(id: string) {
  "use cache";
  cacheLife("seconds");
  try {
    const response = await fetch(
      `${process.env.NEXT_API_URL}/next-api/?api=game&id=${id}`,
    );
    return response.json();
  } catch (error) {
    return null;
  }
}

async function GameDetail({ params }: Props) {
  const { id } = await params;
  const gameDetail: GameData = await getGameDetail(id);

  if (!gameDetail) {
    redirect("/");
  }

  return (
    <main className="pb-20">
      <Cover game={gameDetail} />
      <section className="mt-6">
        <Container>
          <div className="flex flex-col gap-6">
            <h1 className="font-bold text-2xl">{gameDetail.title}</h1>
            <p>{gameDetail.description}</p>

            <div className=" flex flex-col gap-4">
              <h3 className="font-bold">Plataformas disponíveis:</h3>
              <div className="flex gap-2 flex-wrap">
                {gameDetail.platforms.map((item) => (
                  <Tag text={item} key={item} />
                ))}
              </div>
            </div>

            <div className=" flex flex-col gap-4 ">
              <h3 className="font-bold">Categorias:</h3>
              <div className="flex gap-2 flex-wrap">
                {gameDetail.categories.map((item) => (
                  <Tag text={item} key={item} />
                ))}
              </div>
            </div>

            <span>
              <span className="font-bold">Lançamento:</span>{" "}
              {gameDetail.release}
            </span>
          </div>
        </Container>
      </section>
      <section className="mt-8">
        <Container>
          <div className="flex flex-col gap-4">
            <h3 className="font-bold">Outros jogos que recomendamos:</h3>

            <GameCoverHome />
          </div>
        </Container>
      </section>
    </main>
  );
}

export default function Game({ params }: Props) {
  return (
    <>
      <Suspense>
        <GameDetail params={params} />
      </Suspense>
    </>
  );
}
