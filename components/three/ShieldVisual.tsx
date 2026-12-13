"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import ShieldFallback from "./ShieldFallback";

/**
 * Three.js is pulled in only on the client, only after we have confirmed the
 * device can actually create a WebGL context. Devices that cannot — locked-down
 * corporate browsers, older mobiles, visitors who asked for reduced motion —
 * get the static SVG fallback and never download the 3D bundle at all.
 */
const ShieldScene = dynamic(() => import("./ShieldScene"), {
  ssr: false,
  loading: () => <ShieldFallback />,
});

type Capability = { enabled: boolean; lowPower: boolean };

const SERVER_CAPABILITY: Capability = { enabled: false, lowPower: false };

/* Probed once per page load and cached: useSyncExternalStore requires a
   snapshot that is referentially stable between reads. */
let cached: Capability | null = null;

function probe(): Capability {
  if (cached) return cached;

  let webgl = false;
  try {
    const canvas = document.createElement("canvas");
    webgl = Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl"),
    );
  } catch {
    webgl = false;
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const lowCores =
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency <= 2;

  cached = {
    enabled: webgl && !reducedMotion && !lowCores,
    /* Coarse pointers still get the scene — there is simply no cursor to
       track, so the idle drift carries it, at a lower pixel ratio. */
    lowPower: coarsePointer,
  };

  return cached;
}

/* The capability never changes after load, so there is nothing to subscribe
   to; the no-op unsubscribe satisfies the store contract. */
const subscribe = () => () => {};

export default function ShieldVisual() {
  const capability = useSyncExternalStore(
    subscribe,
    probe,
    () => SERVER_CAPABILITY,
  );

  if (!capability.enabled) {
    return <ShieldFallback />;
  }

  return (
    <div className="absolute inset-0" aria-hidden>
      <ShieldScene lowPower={capability.lowPower} />
    </div>
  );
}
