"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
  Visual layout — two rows, each row has two cards side by side.
  The centre/featured card spans its own full row.

  Row 0  (top pair)   : [kensington — left]   [people — right]
  Row 1  (centre)     : [featured — centre]
  Row 2  (bottom pair): [badge — left]         [mayfair — right]
  Row 3  (headline)   : OUR MISSION

  Each card lives in normal flow so its DOM Y position is real.
  Horizontal placement is done with marginLeft / marginRight so
  the card still occupies its row height for scroll purposes.
  GSAP only animates x (horizontal fly-in) + opacity.
*/

export default function CardMosaic() {
  const sectionRef    = useRef<HTMLDivElement>(null);
  const kensingtonRef = useRef<HTMLDivElement>(null);
  const peopleRef     = useRef<HTMLDivElement>(null);
  const featuredRef   = useRef<HTMLDivElement>(null);
  const badgeRef      = useRef<HTMLDivElement>(null);
  const mayfairRef    = useRef<HTMLDivElement>(null);
  const headlineRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // helper: create one reversible ScrollTrigger per card
      function wire(
        el: HTMLDivElement | null,
        fromX: number,
        fromY = 0,
        rotate = 0,
      ) {
        if (!el) return;
        gsap.set(el, { x: fromX, y: fromY, opacity: 0, rotation: rotate });

        const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out", duration: 0.85 } });
        tl.to(el, { x: 0, y: 0, opacity: 1, rotation: rotate });

        ScrollTrigger.create({
          trigger: el,
          start: "top 88%",   // fires when the card's own top hits 88% of viewport
          onEnter:     () => tl.play(),
          onLeaveBack: () => tl.reverse(),
          onEnterBack: () => tl.play(),
        });
      }

      // top row — fly in from sides
      wire(kensingtonRef.current, -360, 0,  1);
      wire(peopleRef.current,      360, 0,  1.5);

      // centre card — drop from top
      wire(featuredRef.current,    0,  -300, -2);

      // bottom row — fly in from sides
      wire(badgeRef.current,      -360, 0,  0);
      wire(mayfairRef.current,     360, 0, -1);

      // headline — rise from below
      gsap.set(headlineRef.current, { y: 60, opacity: 0 });
      const hlTl = gsap.timeline({ paused: true });
      hlTl.to(headlineRef.current, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" });
      ScrollTrigger.create({
        trigger: headlineRef.current,
        start: "top 90%",
        onEnter:     () => hlTl.play(),
        onLeaveBack: () => hlTl.reverse(),
        onEnterBack: () => hlTl.play(),
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* ── shared styles ── */
  const row: React.CSSProperties = {
    display: "flex",
    alignItems: "flex-start",
    padding: "0 40px",
  };

  return (
    <div ref={sectionRef} style={{ background: "var(--black)", overflow: "hidden", paddingBottom: 80 }}>

      {/* ── Row 0 — top pair ── */}
      <div style={{ ...row, justifyContent: "space-between", paddingTop: 80, paddingBottom: 40 }}>

        {/* Kensington — flies from LEFT */}
        <div ref={kensingtonRef} style={{ width: 160, willChange: "transform, opacity" }}>
          <div style={{ overflow: "hidden", borderRadius: 2 }}>
            <div style={{
              height: 120,
              backgroundImage: "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=500&q=85')",
              backgroundSize: "cover", backgroundPosition: "center",
              filter: "grayscale(1) brightness(0.65)",
            }} />
            <p style={{ fontSize: 11, color: "rgba(245,245,240,0.55)", padding: "9px 12px", background: "#111110", fontFamily: "var(--font-inter)" }}>
              Kensington W8
            </p>
          </div>
        </div>

        {/* People — flies from RIGHT */}
        <div ref={peopleRef} style={{ width: 250, willChange: "transform, opacity" }}>
          <div style={{ background: "#111110", borderRadius: 2, overflow: "hidden" }}>
            <div style={{
              height: 190,
              backgroundImage: "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=85')",
              backgroundSize: "cover", backgroundPosition: "center",
              filter: "grayscale(1)",
            }} />
            <p style={{ fontSize: 11, color: "rgba(136,136,132,1)", padding: "12px 16px", fontFamily: "var(--font-inter)" }}>
              120+ combined years of property expertise in Central London
            </p>
          </div>
        </div>

      </div>

      {/* ── Row 1 — featured centre card ── */}
      <div style={{ ...row, justifyContent: "center", paddingBottom: 40 }}>
        <div ref={featuredRef} style={{ width: 360, willChange: "transform, opacity" }}>
          <div style={{ background: "#ffffff", borderRadius: 2, overflow: "hidden", transform: "rotate(-2deg)" }}>
            <div style={{
              height: 215,
              backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=85')",
              backgroundSize: "cover", backgroundPosition: "center",
            }} />
            <div style={{ padding: "18px 22px 22px" }}>
              <p style={{ fontSize: 17, fontWeight: 600, color: "#0a0a0a", marginBottom: 8, fontFamily: "var(--font-inter)" }}>
                Hallam Street, Marylebone W1
              </p>
              <p style={{ fontSize: 12, fontWeight: 300, color: "#555", lineHeight: 1.65, fontFamily: "var(--font-inter)" }}>
                3 bed · 3 bath · 101 m² — beautifully presented in the heart of Marylebone, moments from Regent&apos;s Park.
              </p>
              <p style={{ fontSize: 12, fontStyle: "italic", color: "#999", marginTop: 10, fontFamily: "var(--font-inter)" }}>
                Price £1,800,000
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Row 2 — bottom pair ── */}
      <div style={{ ...row, justifyContent: "space-between", paddingBottom: 60 }}>

        {/* Badge — flies from LEFT */}
        <div ref={badgeRef} style={{ width: 175, willChange: "transform, opacity" }}>
          <div style={{ background: "#ffffff", borderRadius: 2, padding: "14px 18px" }}>
            <div style={{ fontSize: 76, color: "#0a0a0a", lineHeight: 1, fontFamily: "var(--font-bebas)" }}>EST</div>
            <div style={{ fontSize: 76, color: "#0a0a0a", lineHeight: 1, fontFamily: "var(--font-bebas)" }}>2005</div>
          </div>
        </div>

        {/* Mayfair — flies from RIGHT */}
        <div ref={mayfairRef} style={{ width: 230, willChange: "transform, opacity" }}>
          <div style={{ background: "#111110", borderRadius: 2, overflow: "hidden" }}>
            <div style={{
              height: 160,
              backgroundImage: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=85')",
              backgroundSize: "cover", backgroundPosition: "center",
              filter: "grayscale(1)",
            }} />
            <p style={{ fontSize: 11, color: "#f5f5f0", padding: "12px 16px", fontFamily: "var(--font-inter)" }}>
              Mayfair · Bayswater · Vauxhall
            </p>
          </div>
        </div>

      </div>

      {/* ── Row 3 — OUR MISSION headline ── */}
      <div ref={headlineRef} style={{ padding: "0 44px 48px", willChange: "transform, opacity" }}>
        <div
          className="font-bebas display-text"
          style={{
            fontSize: "clamp(80px, 11vw, 140px)",
            color: "var(--white2)",
            lineHeight: 0.88,
            pointerEvents: "none",
          }}
        >
          OUR<br />MISSION
        </div>
      </div>

    </div>
  );
}
