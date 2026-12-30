
(() => {
  "use strict";

  const initBadge3D = () => {
    const container = document.querySelector(".jp-badge-container");
    if (!container) return;

    const scene = container.querySelector("#scene3d");
    const rig = container.querySelector("#badgeRig");
    const shadow = container.querySelector("#floorShadow");

    const resetButton = container.querySelector("#btnReset");
    const flipButton = container.querySelector("#btnFlip");
    const backButton = container.querySelector("#btnBack");
    const autoButton = container.querySelector("#btnAuto");

    if (!scene || !rig) return;

    // Estado de rotación
    let rotationX = -5;
    let rotationY = 0;
    let targetX = rotationX;
    let targetY = rotationY;

    let velocityX = 0;
    let velocityY = 0;

    let isDragging = false;
    let isAutoRotating = false;
    let isFlipped = false;

    let previousX = 0;
    let previousY = 0;
    let animationFrame = null;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const clamp = (value, min, max) =>
      Math.min(Math.max(value, min), max);

    const normalizeAngle = (angle) =>
      ((angle % 360) + 360) % 360;

    const render = () => {
      const x = rotationX;
      const y = rotationY;

      rig.style.transform =
        `rotateX(${x}deg) rotateY(${y}deg)`;

      if (shadow) {
        const intensity = 0.55 + Math.abs(x) / 180;
        shadow.style.opacity = clamp(intensity, 0.35, 0.9);
        shadow.style.transform =
          `translateZ(-45px) rotateX(80deg) scale(${1 + Math.abs(y % 90) / 360})`;
      }
    };

    // Animación e inercia
    const animate = () => {
      if (!isDragging) {
        if (isAutoRotating) {
          targetY += 0.45;
        }

        velocityX *= 0.92;
        velocityY *= 0.92;

        targetX += velocityX;
        targetY += velocityY;

        targetX = clamp(targetX, -55, 55);

        rotationX += (targetX - rotationX) * 0.12;
        rotationY += (targetY - rotationY) * 0.12;
      } else {
        rotationX += (targetX - rotationX) * 0.2;
        rotationY += (targetY - rotationY) * 0.2;
      }

      render();
      animationFrame = requestAnimationFrame(animate);
    };

    const stopAutoRotation = () => {
      isAutoRotating = false;
      autoButton?.classList.remove("active");

      if (autoButton) {
        autoButton.setAttribute("aria-pressed", "false");
      }
    };

    // Arrastre con ratón y pantalla táctil
    const pointerDown = (event) => {
      if (event.target.closest("button, a")) return;

      isDragging = true;
      previousX = event.clientX;
      previousY = event.clientY;

      velocityX = 0;
      velocityY = 0;

      stopAutoRotation();

      scene.setPointerCapture?.(event.pointerId);
    };

    const pointerMove = (event) => {
      if (!isDragging) return;

      const deltaX = event.clientX - previousX;
      const deltaY = event.clientY - previousY;

      targetY += deltaX * 0.65;
      targetX -= deltaY * 0.55;

      targetX = clamp(targetX, -55, 55);

      velocityY = deltaX * 0.12;
      velocityX = -deltaY * 0.1;

      previousX = event.clientX;
      previousY = event.clientY;
    };

    const pointerUp = (event) => {
      if (!isDragging) return;

      isDragging = false;

      if (scene.hasPointerCapture?.(event.pointerId)) {
        scene.releasePointerCapture(event.pointerId);
      }
    };

    scene.addEventListener("pointerdown", pointerDown);
    scene.addEventListener("pointermove", pointerMove);
    scene.addEventListener("pointerup", pointerUp);
    scene.addEventListener("pointercancel", pointerUp);
    scene.addEventListener("lostpointercapture", () => {
      isDragging = false;
    });

    // Giro mediante rueda del ratón
    scene.addEventListener(
      "wheel",
      (event) => {
        event.preventDefault();

        stopAutoRotation();

        targetY += event.deltaY * 0.12;
        targetX = clamp(
          targetX + event.deltaX * 0.08,
          -55,
          55
        );
      },
      { passive: false }
    );

    // Restablecer posición
    resetButton?.addEventListener("click", () => {
      stopAutoRotation();

      isFlipped = false;
      targetX = -5;
      targetY = 0;

      velocityX = 0;
      velocityY = 0;

      flipButton?.classList.remove("active");
      flipButton?.setAttribute("aria-pressed", "false");
    });

    // Mostrar reverso
    const flipBadge = () => {
      stopAutoRotation();

      isFlipped = !isFlipped;
      targetY += isFlipped ? 180 : 180;

      flipButton?.classList.toggle("active", isFlipped);
      flipButton?.setAttribute(
        "aria-pressed",
        String(isFlipped)
      );
    };

    flipButton?.addEventListener("click", flipBadge);
    backButton?.addEventListener("click", flipBadge);

    // Rotación automática
    autoButton?.addEventListener("click", () => {
      isAutoRotating = !isAutoRotating;

      autoButton.classList.toggle("active", isAutoRotating);
      autoButton.setAttribute(
        "aria-pressed",
        String(isAutoRotating)
      );

      if (isAutoRotating) {
        velocityX = 0;
        velocityY = 0;
      }
    });

    // Pausar al cambiar de pestaña
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        velocityX = 0;
        velocityY = 0;
      }
    });

    // Evitar animación si el usuario la ha reducido
    if (reducedMotion) {
      render();
      return;
    }

    if (animationFrame === null) {
      animate();
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBadge3D, {
      once: true
    });
  } else {
    initBadge3D();
  }
})();
