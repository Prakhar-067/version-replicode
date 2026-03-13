import React, { useLayoutEffect, useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

const carouselItems = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1706485220806-2d0d9ce98555?q=80&w=2127&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    link: "https://unsplash.com/de/fotos/ein-hohes-gebaude-mit-einer-uhr-an-der-seite-cI09n4yMIYc",
    text: "Architecture Example 1",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1706146280538-620fa8cda080?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    link: "https://unsplash.com/de/fotos/ein-sehr-hohes-gebaude-mit-vielen-fenstern-3svDIdPOT6M",
    text: "Architecture Example 2",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1702298616106-adbe0f447455?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    link: "https://unsplash.com/de/fotos/ein-sehr-hohes-gebaude-mit-vielen-fenstern-ivYgEOo7MnQ",
    text: "Architecture Example 3",
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1565363887713-783cd82d36d2?q=80&w=1364&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    link: "https://unsplash.com/de/fotos/weiss-graues-gebaudekonzept-8yOPWMS46CQ",
    text: "Architecture Example 4",
  },
  {
    id: 5,
    img: "https://images.unsplash.com/photo-1701025034709-bef78e69d1ee?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    link: "https://unsplash.com/de/fotos/ein-paar-hohe-gebaude-mit-vielen-fenstern-duj9YsiNKvM",
    text: "Architecture Example 5",
  },
  {
    id: 6,
    img: "https://images.unsplash.com/photo-1701824580548-4f285fc0b80a?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    link: "https://unsplash.com/de/fotos/die-spiegelung-eines-gebaudes-in-den-fenstern-eines-anderen-gebaudes-QT6ltyDT7UA",
    text: "Architecture Example 6",
  },
  {
    id: 7,
    img: "https://images.unsplash.com/photo-1558472306-75b150ac26eb?q=80&w=2030&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    link: "https://unsplash.com/de/fotos/nahaufnahme-des-weissen-gebaudes-tKnda8e9ejM",
    text: "Architecture Example 7",
  },
  {
    id: 8,
    img: "https://images.unsplash.com/photo-1713623210045-95d02b35c4a2?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    link: "https://unsplash.com/de/fotos/ein-hohes-gebaude-mit-zwei-balkonen-und-einer-uhr-sYg7bcIodC8",
    text: "Architecture Example 8",
  },
  {
    id: 9,
    img: "https://images.unsplash.com/photo-1700846968547-ace2dacd5e0b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    link: "https://unsplash.com/de/fotos/eine-nahaufnahme-der-seite-eines-gebaudes-VvhIUx1lITA",
    text: "Architecture Example 9",
  },
  {
    id: 10,
    img: "https://images.unsplash.com/photo-1700846978475-5f4dd936c00a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    link: "https://unsplash.com/de/fotos/eine-wand-aus-metallquadraten-und-quadraten-a_XIDnN6C0Y",
    text: "Architecture Example 10",
  },
  {
    id: 11,
    img: "https://images.unsplash.com/photo-1707788620837-cd3efcce3ceb?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    link: "https://unsplash.com/de/fotos/eine-nahaufnahme-einer-metallstruktur-mit-einem-himmelshintergrund-9u9t6gP8R-s",
    text: "Architecture Example 11",
  },
];

function App() {
  const wrapperRef = useRef(null);
  const heroRef = useRef(null);
  const heroBgRef = useRef(null);
  const imageContainerRef = useRef(null);
  const introRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
    };

    document.addEventListener("contextmenu", handleContextMenu);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "i")) ||
        (e.ctrlKey && e.shiftKey && (e.key === "J" || e.key === "j")) ||
        (e.ctrlKey && (e.key === "u" || e.key === "U"))
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useLayoutEffect(() => {
    // --- LENIS SETUP ---
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false, // Optional: keep touch scroll native for better mobile feel
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    // Connect Lenis to ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0); // Crucial for sync

    // --- GSAP ANIMATION ---
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current, // Pin only the hero section
          start: "top top",
          end: "+=200%", // Pin for 200% of viewport height
          pin: true,
          scrub: true, // Use scrub: true or a small number with Lenis
          markers: false,
        },
      });

      // Zoom animation
      tl.to(imageContainerRef.current.querySelector("img"), {
        scale: 2,
        z: 250,
        transformOrigin: "center center",
        ease: "none",
        force3D: true,
      })
        // Scale the hero background image as well
        .to(
          heroBgRef.current,
          {
            scale: 1.4,
            transformOrigin: "center center",
            ease: "none",
            force3D: true,
          },
          "<",
        )
        .to(
          introRef.current,
          {
            opacity: 0,
            duration: 0.5,
          },
          0,
        )
        // Darken overlay as we scroll
        .to(
          overlayRef.current,
          {
            opacity: 0.8, // Slightly darker to blend better
            ease: "none",
          },
          0,
        );
    }, wrapperRef);

    return () => {
      ctx.revert();
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <div className="wrapper" ref={wrapperRef}>
      {/* 
         HERO SECTION (Pinned)
         We group everything that stays on screen initially into this Hero section.
         The Image is now INSIDE the Hero so it pins naturally with it.
      */}
      <section
        className="section hero-wrapper"
        ref={heroRef}
        style={{
          height: "100vh",
          width: "100%",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Intro Text */}
        <div className="intro" ref={introRef}>
          <h1>The Story of</h1>
          <p>something very spooky</p>
        </div>

        {/* Hero Background Image (The Cityscape) */}
        <div
          className="section hero"
          ref={heroBgRef}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 0,
          }}
        ></div>

        {/* Hero Foreground Image (The Moon/Frame) */}
        <div className="image-container" ref={imageContainerRef}>
          <img
            src="https://uploads-ssl.webflow.com/5cff83ac2044e22cb8cf2f11/5d13364599bb70e3560cc4e5_background-min%203.png"
            alt="Spooky background"
          />
        </div>

        {/* Overlay for darkening */}
        <div className="overlay" ref={overlayRef} style={{ zIndex: 5 }}></div>
      </section>

      {/* 
         CONTENT SECTIONS (Scroll naturally after Hero unpins)
      */}
      <div className="content">
        {/* Removed empty spacer section for better sync */}

        <section className="section gradient-blue">
          <div className="carousel-container">
            <div className="carousel">
              <div className="carousel-control-button left">
                <input type="radio" name="carousel-control-input" />
              </div>
              <div className="carousel-control-button right">
                <input
                  type="radio"
                  name="carousel-control-input"
                  defaultChecked
                />
              </div>
              <div className="carousel-rotation-direction">
                <ul
                  className="carousel-item-wrapper"
                  style={{ "--_num-elements": 11 }}
                >
                  {carouselItems.map((item) => (
                    <li
                      key={item.id}
                      className="carousel-item"
                      style={{
                        "--_index": item.id,
                        "--_image-url": `url('${item.img}')`,
                      }}
                    >
                      <a href={item.link} target="_blank" rel="noreferrer">
                        {item.text}
                      </a>
                    </li>
                  ))}
                  <li className="carousel-ground"></li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
