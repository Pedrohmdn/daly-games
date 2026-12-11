"use client";
import { useRouter } from "next/navigation";

import { BsSearch } from "react-icons/bs";

export default function SearchForm() {
  const router = useRouter();
  async function handleSearch(formData: FormData) {
    const input = formData.get("search") as string;

    if (input === "") return;

    router.push(`/game/search/${input}`);
  }
  return (
    <form
      className="w-full flex  bg-slate-200 rounded-lg pr-4"
      action={handleSearch}
    >
      <input
        type="text"
        placeholder="Está procurando algum jogo?"
        className=" w-full h-11  p-4 outline-none"
        name="search"
      />
      <button type="submit" className="cursor-pointer">
        <BsSearch size={24} className="text-orange-600 " />
      </button>
    </form>
  );
}
