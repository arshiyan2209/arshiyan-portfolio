import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function useMotion() {
  useLayoutEffect(() => {
    function attract(e: PointerEvent) {
      if (
        e.pointerType !== "mouse" ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const btn = (e.target as Element).closest<HTMLElement>(".primary");
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      btn.style.translate =
        e.type === "pointerout"
          ? ""
          : (e.clientX - rect.left - rect.width / 2) * 0.06 +
            "px " +
            (e.clientY - rect.top - rect.height / 2) * 0.12 +
            "px";
    }
    document.addEventListener("pointermove", attract);
    document.addEventListener("pointerout", attract);
    const mm = gsap.matchMedia();
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("nav a"),
    );
    function update() {
      const current = links
        .filter(
          (a) =>
            (document.querySelector(a.hash)?.getBoundingClientRect().top ??
              Infinity) <
            innerHeight * 0.42,
        )
        .pop();
      links.forEach((a) =>
        a === current
          ? a.setAttribute("aria-current", "location")
          : a.removeAttribute("aria-current"),
      );
    }
    update();
    window.addEventListener("scroll", update);
    const resize = new ResizeObserver(() => ScrollTrigger.refresh());
    resize.observe(document.body);
    gsap.to(".progress", {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { scrub: true, start: 0, end: "max" },
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".intro>*", {
        y: 24,
        opacity: 0,
        stagger: 0.09,
        duration: 0.75,
        ease: "power3.out",
      });
      gsap.from(".layer", {
        y: -65,
        opacity: 0,
        stagger: 0.13,
        duration: 0.9,
        ease: "power3.out",
      });
      gsap.to(".machine", {
        yPercent: 17,
        scale: 0.86,
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.utils.toArray<HTMLElement>("h2,article,.group").forEach((el) =>
        gsap.from(el, {
          x: -24,
          opacity: 0,
          duration: 0.7,
          scrollTrigger: { trigger: el, start: "top 94%" },
        }),
      );
      gsap.from(".line", {
        scaleY: 0,
        scrollTrigger: {
          trigger: ".timeline",
          start: "top 75%",
          end: "bottom 60%",
          scrub: true,
        },
      });
      document.querySelectorAll(".counter").forEach((el) =>
        gsap.from(el, {
          innerText: 0,
          snap: { innerText: el.innerHTML.includes(".") ? 0.1 : 1 },
          scrollTrigger: { trigger: el },
          duration: 1.3,
        }),
      );
    });
    return () => {
      document.removeEventListener("pointermove", attract);
      document.removeEventListener("pointerout", attract);
      mm.revert();
      resize.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);
}
