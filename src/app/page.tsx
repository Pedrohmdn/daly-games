import Container from "@/Components/Container";
import GameCoverHome from "@/Components/GameCoverHome";
import GamesList from "@/Components/GamesList";
import SearchForm from "@/Components/SearchForm";
import { Suspense } from "react";

export default async function Home() {
  return (
    <main className="flex flex-col gap-11 pb-20">
      <section>
        <Container>
          <div className="flex items-center flex-col gap-5 ">
            <h1 className="font-bold text-3xl">
              Separamos um jogo exclusivo pra você
            </h1>

            <Suspense
              fallback={
                <div className="w-full h-90 bg-zinc-400 animate-pulse" />
              }
            >
              <GameCoverHome />
            </Suspense>
          </div>
          <div className="mt-11">
            <SearchForm />
          </div>
        </Container>
      </section>
      <section>
        <Container>
          <div className="flex flex-col gap-6">
            <h2 className="font-bold text-2xl">Jogos para conhecer</h2>
            <Suspense>
              <GamesList />
            </Suspense>
          </div>
        </Container>
      </section>
    </main>
  );
}
