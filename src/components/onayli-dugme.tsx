"use client";

/** Formu göndermeden önce "Emin misiniz?" diye soran düğme (silme gibi işlemler için) */
export function OnayliDugme({ soru, children, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { soru: string }) {
  return (
    <button {...p} onClick={(e) => { if (!window.confirm(soru)) e.preventDefault(); }}>
      {children}
    </button>
  );
}
