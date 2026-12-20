"use client";

import { useEffect, useRef, useState } from "react";
import {
  X,
  RotateCcw,
  Maximize2,
  Minimize2,
  Play,
  Pause,
  ZoomIn,
  ZoomOut,
  Move,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import * as THREE from "three";
import type { Panorama360Config } from "@/types/travel";

interface Panorama360ViewerProps {
  title: string;
  subtitle?: string;
  panorama: Panorama360Config;
  onClose?: () => void;
}

export function Panorama360Viewer({
  title,
  subtitle,
  panorama,
  onClose,
}: Panorama360ViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const autoRotateRef = useRef(autoRotate);
  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  const controlsApiRef = useRef<{
    reset: () => void;
    zoomBy: (deltaFov: number) => void;
  } | null>(null);

  // Track fullscreen changes & Escape key (never locks page scrolling!)
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, []);

  // Mount Three.js equirectangular 360° sphere inside this inline container
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => {
        setError("WebGL is not available on this device or browser.");
        setLoading(false);
      });
      return;
    }

    const width = host.clientWidth || 960;
    const height = host.clientHeight || 520;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#140d09");

    const defaultFov = 72;
    const camera = new THREE.PerspectiveCamera(defaultFov, width / height, 1, 1100);
    const lookTarget = new THREE.Vector3();

    const geometry = new THREE.SphereGeometry(500, 64, 40);
    geometry.scale(-1, 1, 1);

    const material = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Horizontal center of Three.js equirectangular sphere sits at lon = 180°, lat = 0°
    const initialLon = 180 + (panorama.initialYaw ?? 0);
    const initialLat = panorama.initialPitch ?? 3;

    let lon = initialLon;
    let lat = initialLat;
    let targetLon = initialLon;
    let targetLat = initialLat;
    let targetFov = defaultFov;

    let isDragging = false;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let startLon = initialLon;
    let startLat = initialLat;
    let pinchStartDist: number | null = null;
    let pinchStartFov = defaultFov;

    const loader = new THREE.TextureLoader();
    let texture: THREE.Texture | null = null;
    let disposed = false;

    loader.load(
      panorama.src,
      (loaded) => {
        if (disposed) {
          loaded.dispose();
          return;
        }
        texture = loaded;
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
        material.map = texture;
        material.needsUpdate = true;
        setLoading(false);
      },
      undefined,
      () => {
        if (disposed) return;
        setError("Could not load the 360° panorama image. Please try again.");
        setLoading(false);
      }
    );

    controlsApiRef.current = {
      reset: () => {
        targetLon = initialLon;
        targetLat = initialLat;
        targetFov = defaultFov;
      },
      zoomBy: (deltaFov: number) => {
        targetFov = THREE.MathUtils.clamp(targetFov + deltaFov, 36, 92);
      },
    };

    const el = renderer.domElement;
    // Allow normal vertical page scrolling with touch unless actively dragging the panorama
    el.style.touchAction = "pan-y";
    el.style.cursor = "grab";

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      isDragging = true;
      el.style.touchAction = "none";
      el.style.cursor = "grabbing";
      pointerStartX = e.clientX;
      pointerStartY = e.clientY;
      startLon = targetLon;
      startLat = targetLat;
      el.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      // Only prevent scroll while actively dragging on the picture itself
      e.preventDefault();
      const sensitivity = (camera.fov / 75) * 0.14;
      targetLon = (pointerStartX - e.clientX) * sensitivity + startLon;
      targetLat = THREE.MathUtils.clamp(
        (e.clientY - pointerStartY) * sensitivity + startLat,
        -80,
        80
      );
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      el.style.touchAction = "pan-y";
      el.style.cursor = "grab";
      try {
        el.releasePointerCapture?.(e.pointerId);
      } catch {
        // Ignore if pointer capture wasn't active
      }
    };

    // Only hijack scroll wheel while dragging on the picture, holding Ctrl/Cmd, or in fullscreen.
    // Otherwise let the page scroll completely freely at all times!
    const onWheel = (e: WheelEvent) => {
      const inFullscreen = document.fullscreenElement === containerRef.current;
      if (isDragging || e.ctrlKey || e.metaKey || inFullscreen) {
        e.preventDefault();
        targetFov = THREE.MathUtils.clamp(targetFov + e.deltaY * 0.04, 36, 92);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        isDragging = false;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchStartDist = Math.hypot(dx, dy);
        pinchStartFov = targetFov;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && pinchStartDist) {
        e.preventDefault();
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        const ratio = pinchStartDist / Math.max(dist, 1);
        targetFov = THREE.MathUtils.clamp(pinchStartFov * ratio, 36, 92);
      }
    };

    const onTouchEnd = () => {
      pinchStartDist = null;
    };

    const resizeObserver = new ResizeObserver(() => {
      const w = host.clientWidth || 960;
      const h = host.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(host);

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointercancel", onPointerUp);
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd);

    let rafId = 0;
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);

      if (!isDragging && autoRotateRef.current) {
        targetLon += 0.045;
      }

      lon += (targetLon - lon) * 0.1;
      lat += (targetLat - lat) * 0.1;
      if (Math.abs(targetFov - camera.fov) > 0.02) {
        camera.fov += (targetFov - camera.fov) * 0.12;
        camera.updateProjectionMatrix();
      }

      const clampedLat = Math.max(-85, Math.min(85, lat));
      const phi = THREE.MathUtils.degToRad(90 - clampedLat);
      const theta = THREE.MathUtils.degToRad(lon);

      lookTarget.set(
        500 * Math.sin(phi) * Math.cos(theta),
        500 * Math.cos(phi),
        500 * Math.sin(phi) * Math.sin(theta)
      );
      camera.lookAt(lookTarget);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("pointercancel", onPointerUp);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      controlsApiRef.current = null;
      texture?.dispose();
      material.dispose();
      geometry.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [panorama.src, panorama.initialYaw, panorama.initialPitch]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen API unavailable on some mobile browsers
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#140d09] text-ivory shadow-2xl ${
        isFullscreen
          ? "h-screen w-screen rounded-none"
          : "h-[460px] w-full rounded-3xl border border-gold/30 sm:h-[540px] lg:h-[600px]"
      }`}
    >
      {/* Top Overlay */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-4 bg-gradient-to-b from-[#140d09]/88 via-[#140d09]/40 to-transparent p-4 sm:p-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-saffron px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-ivory">
              360° Interactive View
            </span>
            {subtitle && (
              <span className="hidden text-xs text-cream/80 sm:inline">
                {subtitle}
              </span>
            )}
          </div>
          <h3 className="mt-1 font-serif text-lg font-semibold text-ivory sm:text-xl">
            {title}
          </h3>
          <p className="text-[11px] text-cream/75">{panorama.label}</p>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close 360 degree viewer"
            className="pointer-events-auto inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-cream/25 bg-brown/75 text-ivory backdrop-blur-md transition hover:border-gold-light hover:bg-saffron"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Three.js Canvas Host */}
      <div ref={canvasHostRef} className="h-full w-full" />

      {/* Loading Overlay */}
      {loading && !error && (
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#140d09]">
          <Loader2 className="h-8 w-8 animate-spin text-gold-light" />
          <p className="text-sm font-medium text-cream/90">
            Loading 360° panorama...
          </p>
        </div>
      )}

      {/* Error Fallback */}
      {error && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#140d09] px-6 text-center">
          <AlertTriangle className="h-8 w-8 text-gold-light" />
          <p className="max-w-md text-sm text-cream/90">{error}</p>
        </div>
      )}

      {/* Bottom Controls */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center justify-between gap-2.5 bg-gradient-to-t from-[#140d09]/90 via-[#140d09]/45 to-transparent p-3.5 sm:flex-row sm:p-5">
        <div className="hidden items-center gap-2 rounded-full border border-cream/15 bg-brown/65 px-3.5 py-1.5 text-[11px] text-cream/85 backdrop-blur-md sm:inline-flex">
          <Move className="h-3.5 w-3.5 text-gold-light" />
          <span>Drag picture to look 360° • Ctrl+Scroll or +/− to zoom</span>
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1 rounded-full border border-cream/20 bg-brown/80 p-1.5 shadow-xl backdrop-blur-md">
          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              autoRotate
                ? "bg-saffron text-ivory"
                : "text-cream/85 hover:bg-ivory/10"
            }`}
            title={autoRotate ? "Pause auto-rotation" : "Start auto-rotation"}
          >
            {autoRotate ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
            <span>{autoRotate ? "Pause" : "Auto-Pan"}</span>
          </button>

          <button
            type="button"
            onClick={() => controlsApiRef.current?.zoomBy(-10)}
            aria-label="Zoom in"
            title="Zoom in"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-cream/90 transition hover:bg-ivory/15"
          >
            <ZoomIn className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => controlsApiRef.current?.zoomBy(10)}
            aria-label="Zoom out"
            title="Zoom out"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-cream/90 transition hover:bg-ivory/15"
          >
            <ZoomOut className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => controlsApiRef.current?.reset()}
            aria-label="Reset camera view"
            title="Reset view"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-cream/90 transition hover:bg-ivory/15"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-cream/90 transition hover:bg-ivory/15"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
