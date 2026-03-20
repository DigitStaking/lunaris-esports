"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";

type NavItem =
  | {
      name: string;
      href: string;
    }
  | {
      name: string;
      children: { name: string; href: string }[];
    };

const navGroups: NavItem[] = [
  { name: "home", href: "/" },
  {
    name: "about",
    children: [
      { name: "about lunaris", href: "/about" },
      { name: "partners", href: "/partners" },
      { name: "brand guidelines", href: "/brand" },
    ],
  },
  {
    name: "esports",
    children: [
      { name: "teams", href: "/teams" },
      { name: "matches", href: "/matches" },
      { name: "achievements", href: "/achievements" },
    ],
  },
  { name: "our creators", href: "/creators" },
  { name: "contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function isGroupActive(group: NavItem) {
    if ("href" in group) return isActive(group.href);
    return group.children.some((child) => isActive(child.href));
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0B0C]/92 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-12">
        <Link href="/" className="shrink-0">
          <Image
            src="/images/logo/lunaris-logo.png"
            alt="Lunaris Esports"
            width={72}
            height={72}
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navGroups.map((group) => {
            if ("href" in group) {
              const active = isActive(group.href);

              return (
                <Link
                  key={group.name}
                  href={group.href}
                  className={`group relative text-sm font-black uppercase tracking-[0.18em] transition duration-300 ${
                    active ? "text-white" : "text-white/75 hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{group.name}</span>
                  <span
                    className={`absolute left-0 -bottom-3 h-[2px] bg-[#D5182A] transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            }

            const active = isGroupActive(group);

            return (
              <div key={group.name} className="group relative">
                <button
                  type="button"
                  className={`relative flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] transition duration-300 ${
                    active ? "text-white" : "text-white/75 hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{group.name}</span>
                  <ChevronDown
                    size={15}
                    className="transition duration-300 group-hover:rotate-180"
                  />
                  <span
                    className={`absolute left-0 -bottom-3 h-[2px] bg-[#D5182A] transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </button>

                <div className="absolute left-0 top-full h-4 w-full" />

                <div className="invisible absolute left-0 top-full mt-4 min-w-[250px] border border-white/10 bg-[#101114] opacity-0 shadow-[0_18px_45px_rgba(0,0,0,0.45)] transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  {group.children.map((child) => {
                    const childActive = isActive(child.href);

                    return (
                      <Link
                        key={child.name}
                        href={child.href}
                        className={`block border-b border-white/5 px-5 py-4 text-xs font-bold uppercase tracking-[0.16em] transition duration-200 last:border-b-0 ${
                          childActive
                            ? "bg-white/[0.04] text-[#D5182A]"
                            : "text-white/75 hover:bg-white/[0.03] hover:text-white"
                        }`}
                      >
                        {child.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center border border-white/10 bg-white/[0.03] p-2 text-white transition hover:border-[#D5182A]/40 hover:text-[#D5182A] lg:hidden"
          aria-label="toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-white/10 bg-[#0A0B0C] lg:hidden">
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
            <div className="space-y-2">
              {navGroups.map((group) => {
                if ("href" in group) {
                  const active = isActive(group.href);

                  return (
                    <Link
                      key={group.name}
                      href={group.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block border border-white/10 px-4 py-3 text-sm font-bold uppercase tracking-[0.16em] transition ${
                        active
                          ? "border-[#D5182A]/40 bg-[#D5182A]/10 text-white"
                          : "bg-white/[0.02] text-white/80 hover:border-[#D5182A]/30 hover:text-white"
                      }`}
                    >
                      {group.name}
                    </Link>
                  );
                }

                const active = isGroupActive(group);
                const expanded = openDropdown === group.name;

                return (
                  <div key={group.name} className="border border-white/10 bg-white/[0.02]">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown((prev) =>
                          prev === group.name ? null : group.name
                        )
                      }
                      className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm font-bold uppercase tracking-[0.16em] transition ${
                        active ? "text-white" : "text-white/80"
                      }`}
                    >
                      <span>{group.name}</span>
                      <ChevronDown
                        size={18}
                        className={`transition duration-300 ${
                          expanded ? "rotate-180 text-[#D5182A]" : ""
                        }`}
                      />
                    </button>

                    {expanded ? (
                      <div className="border-t border-white/10">
                        {group.children.map((child) => {
                          const childActive = isActive(child.href);

                          return (
                            <Link
                              key={child.name}
                              href={child.href}
                              onClick={() => {
                                setMobileOpen(false);
                                setOpenDropdown(null);
                              }}
                              className={`block px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] transition ${
                                childActive
                                  ? "bg-[#D5182A]/10 text-[#D5182A]"
                                  : "text-white/70 hover:bg-white/[0.03] hover:text-white"
                              }`}
                            >
                              {child.name}
                            </Link>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}