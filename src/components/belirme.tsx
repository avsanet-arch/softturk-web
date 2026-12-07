"use client";
import { useEffect } from "react";

/** .belir sınıflı öğeler ekrana girdikçe yumuşakça belirir (JS yoksa hepsi baştan görünür) */
export function Belirme() {
  useEffect(() => {
    const kok = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    kok.classList.add("js-belir");
    const g = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("gorundu"); g.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    const bagla = () => document.querySelectorAll(".belir:not(.gorundu)").forEach((x) => g.observe(x));
    bagla();
    const m = new MutationObserver(bagla);
    m.observe(document.body, { childList: true, subtree: true });
    return () => { g.disconnect(); m.disconnect(); };
  }, []);
  return null;
}
