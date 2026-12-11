import Image from "next/image";
import Container from "../Container";
import Logo from "../../../public/logo.svg";
import Link from "next/link";
import { LiaGamepadSolid } from "react-icons/lia";

export default function Header() {
  return (
    <header className="h-28 flex items-center bg-slate-100 text-black mb-5">
      <Container>
        <div className="flex justify-center  sm:justify-between items-center gap-4">
          <nav className="flex items-center gap-10">
            <Link href={"/"}>
              <Image
                src={Logo}
                alt="Logo"
                width={184}
                height={40}
                quality={100}
                preload
                className="w-full"
              />
            </Link>
          </nav>
          <div className="hidden sm:block">
            <Link href={"/profile"}>
              <LiaGamepadSolid size={40} className="text-slate-600" />
            </Link>
          </div>
        </div>
      </Container>
    </header>
  );
}
