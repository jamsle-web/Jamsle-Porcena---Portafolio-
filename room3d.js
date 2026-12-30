
/* ==========================================
   JAMSLE PORCENA — DEVELOPER STUDIO
   Three.js · Cinematic Room · Emerald Edition
   ========================================== */

(() => {
    'use strict';

    const canvas = document.querySelector('#webgl-canvas');

    if (!canvas || !window.THREE) return;

    // ------------------------------------------
    // CONFIGURACIÓN
    // ------------------------------------------

    const THREE = window.THREE;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        42,
        window.innerWidth / window.innerHeight,
        0.1,
        100
    );

    const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
    });

    renderer.setSize(window.innerWidth, window.innerHeight);

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 1.5)
    );

    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    // ------------------------------------------
    // MATERIALES
    // ------------------------------------------

    const materials = {
        wall: new THREE.MeshStandardMaterial({
            color: 0x111a20,
            roughness: 0.92
        }),

        floor: new THREE.MeshStandardMaterial({
            color: 0x101a20,
            roughness: 0.72,
            metalness: 0.12
        }),

        desk: new THREE.MeshStandardMaterial({
            color: 0x26352f,
            roughness: 0.4,
            metalness: 0.25
        }),

        black: new THREE.MeshStandardMaterial({
            color: 0x080d11,
            roughness: 0.35,
            metalness: 0.45
        }),

        emerald: new THREE.MeshStandardMaterial({
            color: 0x235347,
            roughness: 0.38,
            metalness: 0.35
        }),

        accent: new THREE.MeshStandardMaterial({
            color: 0x8eb69b,
            emissive: 0x235347,
            emissiveIntensity: 1.2
        })
    };

    // ------------------------------------------
    // UTILIDADES
    // ------------------------------------------

    function createBox(
        width,
        height,
        depth,
        material,
        x = 0,
        y = 0,
        z = 0
    ) {
        const geometry = new THREE.BoxGeometry(
            width,
            height,
            depth
        );

        const mesh = new THREE.Mesh(
            geometry,
            material
        );

        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        scene.add(mesh);

        return mesh;
    }

    function createCylinder(
        radiusTop,
        radiusBottom,
        height,
        material,
        x,
        y,
        z
    ) {
        const geometry = new THREE.CylinderGeometry(
            radiusTop,
            radiusBottom,
            height,
            16
        );

        const mesh = new THREE.Mesh(
            geometry,
            material
        );

        mesh.position.set(x, y, z);
        mesh.castShadow = true;

        scene.add(mesh);

        return mesh;
    }

    // ------------------------------------------
    // HABITACIÓN
    // ------------------------------------------

    function buildRoom() {
        // Suelo
        createBox(
            12, 0.25, 10,
            materials.floor,
            0, -0.15, -1
        );

        // Pared posterior
        createBox(
            12, 7, 0.2,
            materials.wall,
            0, 3.35, -5.9
        );

        // Pared lateral izquierda
        createBox(
            0.2, 7, 10,
            materials.wall,
            -6, 3.35, -1
        );

        // Pared lateral derecha
        createBox(
            0.2, 7, 10,
            materials.wall,
            6, 3.35, -1
        );

        // Zócalos esmeralda
        createBox(
            11.8, 0.08, 0.08,
            materials.emerald,
            0, 0.05, -5.75
        );

        createBox(
            0.08, 0.08, 9.8,
            materials.emerald,
            -5.85, 0.05, -1
        );

        createBox(
            0.08, 0.08, 9.8,
            materials.emerald,
            5.85, 0.05, -1
        );
    }

    // ------------------------------------------
    // ESCRITORIO
    // ------------------------------------------

    function buildDesk() {
        // Superficie
        createBox(
            5.2, 0.18, 1.7,
            materials.desk,
            0, 1.65, -1.8
        );

        // Estructura metálica
        [-2.25, 2.25].forEach(x => {
            [-2.35, -1.25].forEach(z => {
                createBox(
                    0.12, 1.55, 0.12,
                    materials.black,
                    x, 0.82, z
                );
            });
        });

        // Refuerzo inferior
        createBox(
            4.5, 0.08, 0.08,
            materials.black,
            0, 0.38, -1.8
        );

        // Iluminación frontal del escritorio
        const deskLight = new THREE.PointLight(
            0x235347,
            1.4,
            4
        );

        deskLight.position.set(0, 1.45, -0.8);
        scene.add(deskLight);
    }

    // ------------------------------------------
    // PANTALLA DE CÓDIGO
    // ------------------------------------------

    function createCodeTexture() {
        const canvas = document.createElement('canvas');

        canvas.width = 1024;
        canvas.height = 600;

        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#081119';
        ctx.fillRect(0, 0, 1024, 600);

        ctx.fillStyle = '#14252c';
        ctx.fillRect(0, 0, 1024, 48);

        // Indicadores de ventana
        ['#d97777', '#d9b56c', '#8eb69b'].forEach(
            (color, index) => {
                ctx.beginPath();
                ctx.fillStyle = color;
                ctx.arc(24 + index * 28, 24, 7, 0, Math.PI * 2);
                ctx.fill();
            }
        );

        ctx.fillStyle = '#8eb69b';
        ctx.font = '22px monospace';
        ctx.fillText('portfolio / developer-studio', 130, 32);

        const lines = [
            'const developer = {',
            '  name: "Jamsle Porcena",',
            '  role: "Web Developer",',
            '  stack: ["Three.js", "React"],',
            '  design: "Emerald Glass",',
            '',
            '  createExperience() {',
            '    return new DigitalWorld();',
            '  }',
            '};',
            '',
            'developer.createExperience();'
        ];

        lines.forEach((line, index) => {
            const y = 100 + index * 39;

            ctx.fillStyle = '#52646c';
            ctx.font = '20px monospace';
            ctx.fillText(
                String(index + 1).padStart(2, '0'),
                30,
                y
            );

            ctx.fillStyle = index % 3 === 0
                ? '#8eb69b'
                : '#c4d2d0';

            ctx.fillText(line, 85, y);
        });

        const texture = new THREE.CanvasTexture(canvas);
        texture.encoding = THREE.sRGBEncoding;

        return texture;
    }

    // ------------------------------------------
    // MONITORES
    // ------------------------------------------

    function buildMonitors() {
        const screenTexture = createCodeTexture();

        // Monitor central
        createBox(
            2.5, 1.55, 0.12,
            materials.black,
            0, 2.85, -2.35
        );

        const screen = new THREE.Mesh(
            new THREE.PlaneGeometry(2.32, 1.36),
            new THREE.MeshBasicMaterial({
                map: screenTexture
            })
        );

        screen.position.set(0, 2.85, -2.282);
        scene.add(screen);

        // Monitor izquierdo
        const leftMonitor = createBox(
            1.65, 1.15, 0.12,
            materials.black,
            -2.05, 2.72, -2.2
        );

        leftMonitor.rotation.y = 0.12;

        const leftScreen = new THREE.Mesh(
            new THREE.PlaneGeometry(1.52, 1.02),
            new THREE.MeshBasicMaterial({
                map: screenTexture
            })
        );

        leftScreen.position.set(-2.05, 2.72, -2.132);
        leftScreen.rotation.y = 0.12;
        scene.add(leftScreen);

        // Monitor derecho
        const rightMonitor = createBox(
            1.65, 1.15, 0.12,
            materials.black,
            2.05, 2.72, -2.2
        );

        rightMonitor.rotation.y = -0.12;

        const rightScreen = new THREE.Mesh(
            new THREE.PlaneGeometry(1.52, 1.02),
            new THREE.MeshBasicMaterial({
                map: screenTexture
            })
        );

        rightScreen.position.set(2.05, 2.72, -2.132);
        rightScreen.rotation.y = -0.12;
        scene.add(rightScreen);

        // Soportes
        createBox(
            0.14, 0.75, 0.14,
            materials.black,
            0, 2.08, -2.3
        );

        createBox(
            0.8, 0.1, 0.5,
            materials.black,
            0, 1.75, -2.3
        );

        [-2.05, 2.05].forEach(x => {
            createBox(
                0.12, 0.55, 0.12,
                materials.black,
                x, 2.08, -2.2
            );
        });
    }

    // ------------------------------------------
    // PC GAMING / WORKSTATION
    // ------------------------------------------

    function buildPC() {
        // Torre
        createBox(
            0.85, 1.65, 0.85,
            materials.black,
            2.15, 2.55, -0.9
        );

        // Panel frontal
        createBox(
            0.68, 1.42, 0.025,
            materials.emerald,
            2.15, 2.55, -0.45
        );

        // Luz interior
        const pcLight = new THREE.PointLight(
            0x8eb69b,
            2,
            2
        );

        pcLight.position.set(2.15, 2.65, -0.35);
        scene.add(pcLight);

        // Ventiladores
        [2.1, 2.55, 3].forEach(y => {
            const fan = new THREE.Mesh(
                new THREE.TorusGeometry(0.16, 0.025, 8, 24),
                materials.accent
            );

            fan.position.set(2.15, y, -0.42);
            scene.add(fan);
        });
    }

    // ------------------------------------------
    // TECLADO Y MOUSE
    // ------------------------------------------

    function buildAccessories() {
        // Teclado
        createBox(
            1.5, 0.08, 0.48,
            materials.black,
            -0.3, 1.79, -0.75
        );

        const keyMaterial = new THREE.MeshStandardMaterial({
            color: 0x8eb69b,
            roughness: 0.5,
            emissive: 0x235347,
            emissiveIntensity: 0.35
        });

        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 12; col++) {
                createBox(
                    0.075, 0.035, 0.075,
                    keyMaterial,
                    -0.95 + col * 0.12,
                    1.845,
                    -0.92 + row * 0.13
                );
            }
        }

        // Mouse
        const mouse = new THREE.Mesh(
            new THREE.SphereGeometry(0.16, 16, 12),
            materials.black
        );

        mouse.scale.set(0.85, 0.45, 1.25);
        mouse.position.set(1.05, 1.83, -0.75);
        scene.add(mouse);
    }

    // ------------------------------------------
    // ESTANTERÍA
    // ------------------------------------------

    function buildBookshelf() {
        const shelfX = -4.6;

        createBox(
            1.7, 3.8, 0.4,
            materials.black,
            shelfX, 2.0, -4.7
        );

        [0.6, 1.6, 2.6, 3.6].forEach(y => {
            createBox(
                1.55, 0.08, 0.55,
                materials.emerald,
                shelfX, y, -4.4
            );
        });

        const bookColors = [
            0x235347,
            0x8eb69b,
            0x263b46,
            0x536c61
        ];

        [0.8, 1.8, 2.8].forEach(y => {
            for (let i = 0; i < 4; i++) {
                const book = createBox(
                    0.18, 0.55 + (i % 2) * 0.15, 0.32,
                    new THREE.MeshStandardMaterial({
                        color: bookColors[i],
                        roughness: 0.8
                    }),
                    shelfX - 0.55 + i * 0.28,
                    y,
                    -4.55
                );

                book.rotation.z = (i % 2) * 0.06;
            }
        });
    }

    // ------------------------------------------
    // ILUMINACIÓN
    // ------------------------------------------

    function buildLighting() {
        const ambient = new THREE.AmbientLight(
            0xc4d2d0,
            0.7
        );

        scene.add(ambient);

        const keyLight = new THREE.DirectionalLight(
            0xffffff,
            1.5
        );

        keyLight.position.set(-3, 7, 4);
        keyLight.castShadow = true;

        scene.add(keyLight);

        const emeraldLight = new THREE.PointLight(
            0x235347,
            5,
            12
        );

        emeraldLight.position.set(-3, 3.5, -3);
        scene.add(emeraldLight);

        const backLight = new THREE.PointLight(
            0x8eb69b,
            2.5,
            8
        );

        backLight.position.set(3, 4, -4);
        scene.add(backLight);
    }

    // ------------------------------------------
    // CONSTRUIR ESCENA
    // ------------------------------------------

    buildRoom();
    buildDesk();
    buildMonitors();
    buildPC();
    buildAccessories();
    buildBookshelf();
    buildLighting();

    // ------------------------------------------
    // CÁMARA CINEMATOGRÁFICA
    // ------------------------------------------

    const isMobile = window.innerWidth < 768;

    camera.position.set(
        isMobile ? 0 : 0.25,
        isMobile ? 3.1 : 3.15,
        isMobile ? 11.5 : 10.5
    );

    camera.lookAt(0, 2.05, -1.5);

    const cameraTarget = {
        x: camera.position.x,
        y: camera.position.y
    };

    const pointer = {
        x: 0,
        y: 0
    };

    // ------------------------------------------
    // MOVIMIENTO SUTIL
    // ------------------------------------------

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!reducedMotion) {
        window.addEventListener('pointermove', event => {
            pointer.x = (
                event.clientX / window.innerWidth - 0.5
            );

            pointer.y = (
                event.clientY / window.innerHeight - 0.5
            );
        }, { passive: true });
    }

    // ------------------------------------------
    // RENDER LOOP
    // ------------------------------------------

    const clock = new THREE.Clock();

    let animationId = null;
    let isVisible = !document.hidden;

    function animate() {
        if (!isVisible) return;

        animationId = requestAnimationFrame(animate);

        const elapsed = clock.getElapsedTime();

        // Movimiento de cámara amortiguado
        if (!reducedMotion) {
            cameraTarget.x = pointer.x * 0.28;
            cameraTarget.y = 3.15 - pointer.y * 0.12;

            camera.position.x += (
                cameraTarget.x - camera.position.x
            ) * 0.025;

            camera.position.y += (
                cameraTarget.y - camera.position.y
            ) * 0.025;
        }

        camera.lookAt(0, 2.05, -1.5);

        // Ambiente lumínico
        renderer.render(scene, camera);
    }

    function startAnimation() {
        if (animationId !== null) return;

        isVisible = true;
        animate();
    }

    function stopAnimation() {
        isVisible = false;

        if (animationId !== null) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    }

    document.addEventListener(
        'visibilitychange',
        () => {
            if (document.hidden) {
                stopAnimation();
            } else {
                startAnimation();
            }
        }
    );

    // ------------------------------------------
    // RESPONSIVE
    // ------------------------------------------

    window.addEventListener('resize', () => {
        const width = window.innerWidth;
        const height = window.innerHeight;

        camera.aspect = width / height;
        camera.fov = width < 768 ? 48 : 42;

        camera.updateProjectionMatrix();

        renderer.setSize(width, height);

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 1.5)
        );
    });

    // Inicio
    startAnimation();

    // Referencia de diagnóstico
    window.portfolioRoom3D = {
        scene,
        camera,
        renderer,
        destroy() {
            stopAnimation();
            renderer.dispose();
        }
    };

})();
