"use client";

import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

/*
  Every scroll animation on the page, set up in one place.
  Sections stay plain server components; they just mark elements with data attributes:
    data-reveal          fades and rises in when it enters the screen
    data-split           heading whose words rise out of a mask
    data-timeline-item   timeline entry: its line fills and its dot ignites as you scroll
    data-scroll-progress the depth bar under the nav
  With reduced motion none of this runs, and CSS keeps everything visible.
*/
export function ScrollAnimations() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Reveals, every time they come into view. batch() groups elements that
      // enter together, so they stagger nicely.
      // Scrolling down: rise up from below. Scrolling back up: drop in from above.
      // Once an element is fully off screen it resets, ready to play again.
      const reveal = (elements: Element[], fromY: number) =>
        gsap.fromTo(
          elements,
          { autoAlpha: 0, y: fromY },
          { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true },
        );
      const reset = (elements: Element[]) => gsap.set(elements, { autoAlpha: 0, overwrite: true });

      ScrollTrigger.batch("[data-reveal]", {
        start: "top 92%", // enters: its top passes 92% down the screen
        end: "bottom 8%", // leaves: its bottom passes 8% from the top
        onEnter: (elements) => reveal(elements, 40),
        onEnterBack: (elements) => reveal(elements, -40),
        onLeave: reset,
        onLeaveBack: reset,
      });

      // 2. Headings: split into words, each word rises out of its line's mask.
      // autoSplit re-splits when fonts load or the width changes, so lines stay correct.
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((heading) => {
        SplitText.create(heading, {
          type: "lines,words",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            gsap.set(heading, { autoAlpha: 1 });
            return gsap.from(self.words, {
              yPercent: 110,
              duration: 1,
              ease: "power4.out",
              stagger: 0.06,
              scrollTrigger: {
                trigger: heading,
                start: "top 90%",
                end: "bottom 10%",
                // onEnter, onLeave, onEnterBack, onLeaveBack: play on the way in
                // (either direction), reset once it's off screen so it can play again
                toggleActions: "play reset play reset",
              },
            });
          },
        });
      });

      // 3. Strata: each entry's line fills with magma while the entry passes the
      // middle of the screen, and its dot ignites when the entry arrives.
      gsap.utils.toArray<HTMLElement>("[data-timeline-item]").forEach((item) => {
        const fill = item.querySelector("[data-timeline-fill]");
        const dot = item.querySelector("[data-timeline-dot]");
        if (fill) {
          gsap.fromTo(
            fill,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: { trigger: item, start: "top 60%", end: "bottom 60%", scrub: true },
            },
          );
        }
        if (dot) {
          ScrollTrigger.create({
            trigger: item,
            start: "top 60%",
            onEnter: () => dot.classList.add("is-lit"),
            onLeaveBack: () => dot.classList.remove("is-lit"),
          });
        }
      });

      // 4. Depth gauge: how far down the volcano you are.
      gsap.fromTo(
        "[data-scroll-progress]",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
        },
      );
    });

    return () => mm.revert();
  });

  return null;
}
