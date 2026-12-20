"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { TbLogout, TbMenu2, TbSparkles, TbTicket, TbUser } from "react-icons/tb";
import { logoutAction } from "@/actions/logout";
import { AskPanelModal } from "@/components/ai/AskPanelModal";
import { Badge } from "@/components/ui";
import { type Localized, useT } from "@/i18n/text";
import type { SessionUser } from "@/lib/session";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

const roleLabel: Record<string, Localized> = {
  ADMIN: { pt: "Administrador", en: "Admin" },
  TECNICO: { pt: "Técnico", en: "Technician" },
  USER: { pt: "Usuário", en: "User" },
};

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function ProfileMenu({ user }: { user: SessionUser }) {
  const t = useT();
  const role = roleLabel[user.role] ? t(roleLabel[user.role]) : user.role;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-3 rounded-full p-1 pr-1 transition-colors hover:bg-fill-2 sm:pr-3"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-brand text-sm font-semibold text-white">
          {initials(user.name) || <TbUser />}
        </span>
        <span className="hidden text-left sm:block">
          <span className="block text-sm font-semibold leading-tight text-link">{user.name}</span>
          <span className="block text-xs text-bodytext">{role}</span>
        </span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-72 rounded-card border border-border bg-card p-5 shadow-md dark:shadow-none"
        >
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-brand text-base font-semibold text-white">
              {initials(user.name)}
            </span>
            <div className="min-w-0">
              <p className="truncate font-semibold text-link">{user.name}</p>
              <p className="text-xs text-bodytext">{role}</p>
              {user.email && <p className="truncate text-xs text-muted">{user.email}</p>}
            </div>
          </div>
          <Link
            href="/dashboard/tickets"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center gap-3 rounded-btn px-2 py-2 text-sm text-link hover:bg-fill-2"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-btn bg-lightprimary text-lg text-primarytext">
              <TbTicket />
            </span>
            {t({ pt: "Meus chamados", en: "My tickets" })}
          </Link>
          <form action={logoutAction} className="mt-3">
            <button
              type="submit"
              role="menuitem"
              className="flex h-10 w-full items-center justify-center gap-2 rounded-btn border border-border text-sm font-semibold text-link transition-colors hover:border-transparent hover:bg-lighterror hover:text-errortext"
            >
              <TbLogout className="h-4 w-4" />
              {t({ pt: "Sair do sistema", en: "Sign out" })}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

type HeaderProps = {
  user: SessionUser;
  onMenuClick: () => void;
};

export function Header({ user, onMenuClick }: HeaderProps) {
  const t = useT();
  const [askOpen, setAskOpen] = useState(false);

  return (
    <header className="flex h-[70px] items-center gap-2 border-b border-border bg-header px-4 backdrop-blur-[8px] sm:px-6">
      <button
        type="button"
        onClick={onMenuClick}
        aria-label={t({ pt: "Abrir menu", en: "Open menu" })}
        className="flex h-10 w-10 items-center justify-center rounded-full text-xl text-link hover:bg-fill-2 xl:hidden"
      >
        <TbMenu2 />
      </button>
      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <button
          type="button"
          onClick={() => setAskOpen(true)}
          className="flex h-10 items-center gap-1.5 rounded-full border border-border-accent bg-badge px-3.5 text-sm font-semibold text-eyebrow transition-colors hover:border-transparent hover:bg-primary hover:text-white sm:px-4"
        >
          <TbSparkles className="h-4 w-4" />
          <span className="hidden sm:inline">{t({ pt: "Perguntar à Agnis", en: "Ask Agnis" })}</span>
          <span className="hidden sm:inline">
            <Badge tone="warning" className="text-[10px] font-semibold">
              {t({ pt: "Prévia", en: "Preview" })}
            </Badge>
          </span>
        </button>
        <LanguageSwitcher className="max-sm:hidden" />
        <ThemeToggle />
        <ProfileMenu user={user} />
      </div>
      <AskPanelModal open={askOpen} onClose={() => setAskOpen(false)} />
    </header>
  );
}
