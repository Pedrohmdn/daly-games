import Container from "@/Components/Container";
import Image from "next/image";
import Avatar from "../../../public/user.png";
import { FaShareAlt } from "react-icons/fa";
import Favorite from "./_components/Favorite";

export default function Profile() {
  return (
    <main className="pb-20">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className=" flex flex-col md:flex-row items-center gap-5">
            <div className="relative h-36 w-36 overflow-hidden rounded-full">
              <Image
                src={Avatar}
                alt="avatar"
                fill
                className="object-cover object-top "
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                loading="eager"
              />
            </div>
            <span className="font-bold text-3xl">Usuário</span>
          </div>
          <div className="flex items-center gap-3.5">
            <button className="bg-slate-700 p-2 text-white rounded-lg cursor-pointer">
              Configuração
            </button>
            <button className="bg-slate-700 p-2 text-white rounded-lg cursor-pointer">
              <FaShareAlt size={24} />
            </button>
          </div>
        </div>
      </Container>

      <section className="mt-14">
        <Container>
          <div className="flex flex-col md:flex-row gap-5">
            <Favorite />
            <Favorite />
            <Favorite />
          </div>
        </Container>
      </section>
    </main>
  );
}
