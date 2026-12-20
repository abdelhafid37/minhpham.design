import { useLayoutEffect, useRef, useState } from "react";
import Logo from "/images/logo.gif";
import usePreloader from "../hooks/usePreloader";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useLenis } from "lenis/react";

const CIRCUMFERENCE = 2 * Math.PI * 132;
const percentToOffset = gsap.utils.mapRange(0, 100, CIRCUMFERENCE, 0);

function Preloader() {
  const { pendingLoaders, setHasEntered, hasEntered } = usePreloader();
  const lenis = useLenis();

  const [isFullyLoaded, setIsFullyLoaded] = useState(false);
  const [hasClickedStart, setHasClickedStart] = useState(false);

  const containerRef = useRef(null);
  const circleRef = useRef(null);
  const logoRef = useRef(null);
  const buttonRef = useRef(null);
  const percentLabelRef = useRef(null);
  const percentValueRef = useRef(null);

  useGSAP(() => {
    const percentValue = percentValueRef.current;
    const percentLabel = percentLabelRef.current;
    const circle = circleRef.current;
    if (!percentValue || !percentLabel || !circle) return;

    let isPageReady = document.readyState === "complete";
    const onPageLoad = () => {
      isPageReady = true;
    };
    window.addEventListener("load", onPageLoad);

    const progress = {
      value: 0,
      sprintSpeed: 0,
      crawlSpeed: 0,
    };

    let brakeForce = 0;
    let progressCap = 98;
    let isVisible = false;

    const qSetOffset = gsap.quickSetter(circle, "strokeDashoffset");

    function updateProgress() {
      progress.value += progress.sprintSpeed + progress.crawlSpeed;

      if (!isPageReady || pendingLoaders.current > 0) {
        progress.crawlSpeed = (progress.crawlSpeed + 0.05) * 0.8;
        progress.sprintSpeed *= 0.5 - brakeForce;
      } else {
        progress.sprintSpeed = 5;
        progress.crawlSpeed = 0;
      }

      brakeForce += 0.0001;

      const percentage = Math.min(Math.floor(progress.value), progressCap);
      percentValue.textContent = percentage;
      qSetOffset(percentToOffset(percentage));

      if (!isVisible && percentage > 1) {
        isVisible = true;
        gsap.to([percentLabel, circle], {
          opacity: 1,
          duration: 0.3,
          ease: "power3.out",
        });
      }

      if (percentage >= 100 && pendingLoaders.current === 0) {
        gsap.ticker.remove(updateProgress);
        setIsFullyLoaded(true);
        return;
      }

      if (progress.value > 100) progressCap = 100;
    }

    gsap.ticker.add(updateProgress);

    return () => {
      window.removeEventListener("load", onPageLoad);
      gsap.ticker.remove(updateProgress);
    };
  }, [pendingLoaders, setIsFullyLoaded]);

  useGSAP(() => {
    if (!isFullyLoaded) return;

    const circle = circleRef.current;
    const percentLabel = percentLabelRef.current;
    const logo = logoRef.current;
    const button = buttonRef.current;
    if (!circle || !percentLabel || !logo || !button) return;

    gsap
      .timeline()
      .to(
        circle,
        {
          strokeDashoffset: -CIRCUMFERENCE,
          duration: 0.6,
          ease: "power3.inOut",
        },
        0,
      )
      .to(
        [percentLabel, circle],
        {
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        0.6,
      )
      .to(
        logo,
        {
          y: -40,
          duration: 0.6,
          ease: "power3.out",
        },
        0.7,
      )
      .to(
        button,
        {
          y: -40,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
        },
        0.8,
      );
  }, [isFullyLoaded]);

  useGSAP(() => {
    if (!hasClickedStart) return;

    const logo = logoRef.current;
    const button = buttonRef.current;
    const container = containerRef.current;
    if (!logo || !button || !container) return;

    gsap.delayedCall(0.3, () => setHasEntered(true));

    gsap
      .timeline({
        onComplete: () =>
          gsap.set(container, {
            visibility: "hidden",
            zIndex: -999,
          }),
      })
      .to([logo, button], {
        opacity: 0,
        stagger: 0.1,
        duration: 0.3,
        ease: "power3.out",
      })
      .to(
        container,
        {
          opacity: 0,
          duration: 0.5,
          ease: "power3.inOut",
        },
        0.3,
      );
  }, [hasClickedStart]);

  useLayoutEffect(() => {
    if (!lenis) return;

    if (hasEntered) lenis.start();
    else lenis.stop();

    return () => lenis.start();
  }, [lenis, hasEntered]);

  return (
    <div
      ref={containerRef}
      className="fixed top-0 left-0 flex items-center justify-center opacity-100 size-full z-preloader bg-dark will-change-opacity"
    >
      <div className="relative">
        <svg
          ref={circleRef}
          width="270"
          height="270"
          viewBox="0 0 270 270"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            strokeDasharray: CIRCUMFERENCE,
            strokeDashoffset: CIRCUMFERENCE,
          }}
          className="opacity-0 h-[16.875rem] w-[16.875rem] -rotate-90"
        >
          <circle cx="136" cy="136" r="132" className="stroke-primary"></circle>
        </svg>

        <div className="absolute flex items-center justify-center -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2">
          <img
            ref={logoRef}
            src={Logo}
            alt="logo"
            width={64}
            height={64}
            className="size-16"
          />
        </div>

        <button
          ref={buttonRef}
          disabled={!isFullyLoaded || hasClickedStart}
          onClick={() => setHasClickedStart(true)}
          type="button"
          className="flex items-center justify-center bg-transparent border border-primary rounded-[4.375rem] h-[2.875rem] w-[12.5rem] mx-auto uppercase absolute bottom-0 left-[calc((16.875rem-12.5rem)/2)] transition-[color,background-color] duration-600 ease-out-quart text-body tracking-body outline-none opacity-0 hover:bg-primary hover:text-dark disabled:cursor-default"
        >
          Start
        </button>

        <span
          ref={percentLabelRef}
          className="text-[.625rem] md:text-[.75rem] font-normal absolute left-0 top-0 w-full text-center mt-[1.125rem] -tracking-[.03em] opacity-0"
        >
          <b ref={percentValueRef} className="font-bold tabular-nums">
            0
          </b>
          %
        </span>
      </div>
    </div>
  );
}

export default Preloader;
