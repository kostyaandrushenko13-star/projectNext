"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, Description } from "@heroui/react";
import { title } from "process";
import { siteConfig } from "@/config/site.config";
import Image from "next/image";

export const Logo = () => {
    return(
     <Image
     src="/logo.jpg"
     alt={siteConfig.title}
     width={50}
     height={55}
     className="rounded-md"
     priority
     />
    );
};
export function Header() {
    const pathname = usePathname();
    const navItems = [
        { href: "/", label: "Рецепты"},
        { href: "/ingredients", label: "Ингредиенты"},
        { href: "/about", label: "О нас"}
    ];

  return (
     <header className="flex w-full items-center justify-between border-b border-zinc-800 px-6 py-4">
      <Link href="/" className="text-xl font-bold">
      <Logo />
      <span>{siteConfig.title}</span>
      </Link>

      <nav className="flex gap-6">
        {navItems.map((item)=>{
            const isActive = pathname === item.href;
    return( 
            <Link key={item.href} href={item.href} className="hover:opacity-80">
             {item.label}
             </Link>
        );
        })}
      </nav>

      <Button>Войти</Button>
    </header>
  );
}