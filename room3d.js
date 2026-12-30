
/* ==========================================
   JAMSLE PORCENA — CINEMATIC DEVELOPER STUDIO
   Three.js · Dark Premium · Emerald Edition
   ========================================== */

(() => {
    'use strict';

    const canvas = document.querySelector('#webgl-canvas');

    if (!canvas || !window.THREE) return;

    const THREE = window.THREE;

    // ==========================================
    // CONFIGURACIÓN GENERAL
    // ==========================================

    const scene = new THREE.Scene();
    scene.background = null;
    scene.fog = new THREE.FogExp2(0x050608, 0.035);

    const camera = new THREE.PerspectiveCamera(
        43,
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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.72;

    // ==========================================
    // MATERIALES
    // ==========================================

    const materials = {
        wall: new THREE.MeshStandardMaterial({
            color: 0x080a0c,
            roughness: 0.98
        }),

        floor: new THREE.MeshStandardMaterial({
            color: 0x07090b,
            roughness: 0.95
        }),

        wood: new THREE.MeshStandardMaterial({
            color: 0x171c1a,
            roughness: 0.78
        }),

        black: new THREE.MeshStandardMaterial({
            color: 0x050607,
            roughness: 0.58,
            metalness: 0.2
        }),

        metal: new THREE.MeshStandardMaterial({
            color: 0x303a38,
            roughness: 0.42,
            metalness: 0.72
        }),

        emerald: new THREE.MeshStandardMaterial({
            color: 0x15382e,
            roughness: 0.65,
            metalness: 0.15
        }),

        greenGlow: new THREE.MeshStandardMaterial({
            color: 0x8eb69b,
            emissive: 0x235347,
            emissiveIntensity: 0.32
        }),

        fabric: new THREE.MeshStandardMaterial({
            color: 0x111514,
            roughness: 0.95
        }),

        white: new THREE.MeshStandardMaterial({
            color: 0x9ca9a2,
            roughness: 0.7
        })
    };

    // ==========================================
    // UTILIDADES
    // ==========================================

    const animatedObjects = [];

    function addBox(
        width,
        height,
        depth,
        material,
        x,
        y,
        z,
        parent = scene
    ) {
        const mesh = new THREE.Mesh(
            new THREE.BoxGeometry(width, height, depth),
            material
        );

        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        parent.add(mesh);
        return mesh;
    }

    function addCylinder(
        radiusTop,
        radiusBottom,
        height,
        material,
        x,
        y,
        z,
        parent = scene
    ) {
        const mesh = new THREE.Mesh(
            new THREE.CylinderGeometry(
                radiusTop,
                radiusBottom,
                height,
                20
            ),
            material
        );

        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        parent.add(mesh);

        return mesh;
    }

    function addSphere(
        radius,
        material,
        x,
        y,
        z,
        parent = scene
    ) {
        const mesh = new THREE.Mesh(
            new THREE.SphereGeometry(radius, 20, 16),
            material
        );

        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        parent.add(mesh);

        return mesh;
    }

    function addLight(color, intensity, distance, x, y, z) {
        const light = new THREE.PointLight(
            color,
            intensity,
            distance
        );

        light.position.set(x, y, z);
        scene.add(light);

        return light;
    }

    // ==========================================
    // HABITACIÓN
    // ==========================================

    function buildRoom() {
        // Suelo oscuro
        addBox(
            13, 0.2, 11,
            materials.floor,
            0, -0.12, -1
        );

        // Pared posterior
        addBox(
            12, 7, 0.18,
            materials.wall,
            0, 3.4, -5.7
        );

        // Paneles decorativos posteriores
        for (let i = -5; i <= 5; i += 1.25) {
            addBox(
                0.018, 5.8, 0.025,
                materials.black,
                i, 3.2, -5.59
            );
        }

        // Zócalo posterior discreto
        addBox(
            11.8, 0.035, 0.04,
            materials.emerald,
            0, 0.08, -5.57
        );

        // Panel lateral izquierdo abierto:
        // evita encerrar visualmente la cámara.
        addBox(
            0.12, 5.5, 5.5,
            materials.wall,
            -6, 2.7, -2.9
        );

        // Detalles verticales de pared
        [-5.7, -5.4].forEach(x => {
            addBox(
                0.035, 4.5, 0.035,
                materials.metal,
                x, 2.7, -3
            );
        });
    }

    // ==========================================
    // ESCRITORIO
    // ==========================================

    function buildDesk() {
        const desk = new THREE.Group();
        scene.add(desk);

        // Superficie principal
        addBox(
            5.5, 0.16, 1.9,
            materials.wood,
            0, 1.65, -1.65,
            desk
        );

        // Borde frontal
        addBox(
            5.45, 0.035, 0.035,
            materials.emerald,
            0, 1.57, -0.68,
            desk
        );

        // Patas metálicas
        [-2.35, 2.35].forEach(x => {
            [-2.35, -1].forEach(z => {
                addBox(
                    0.09, 1.5, 0.09,
                    materials.metal,
                    x, 0.85, z,
                    desk
                );
            });
        });

        // Refuerzo inferior
        addBox(
            4.6, 0.07, 0.07,
            materials.black,
            0, 0.48, -1.65,
            desk
        );

        // Cajonera lateral
        addBox(
            0.72, 0.55, 1.15,
            materials.black,
            -2.05, 1.27, -1.7,
            desk
        );

        addBox(
            0.12, 0.035, 0.035,
            materials.metal,
            -2.05, 1.38, -1.1,
            desk
        );

        // Luz LED bajo escritorio
        addLight(
            0x235347,
            0.38,
            3,
            0, 1.35, -0.7
        );
    }

    // ==========================================
    // TEXTURAS DE MONITORES
    // ==========================================

    function createCodeTexture(type = 0) {
        const textureCanvas = document.createElement('canvas');

        textureCanvas.width = 1024;
        textureCanvas.height = 640;

        const ctx = textureCanvas.getContext('2d');

        ctx.fillStyle = '#080d10';
        ctx.fillRect(0, 0, 1024, 640);

        // Barra superior
        ctx.fillStyle = '#101a1c';
        ctx.fillRect(0, 0, 1024, 54);

        ['#d97777', '#d9b56c', '#8eb69b'].forEach(
            (color, index) => {
                ctx.beginPath();
                ctx.fillStyle = color;
                ctx.arc(25 + index * 28, 27, 8, 0, Math.PI * 2);
                ctx.fill();
            }
        );

        ctx.fillStyle = '#8eb69b';
        ctx.font = '22px monospace';

        ctx.fillText(
            type === 0
                ? 'jamsle-portfolio / main.tsx'
                : type === 1
                    ? 'developer-studio / design.css'
                    : 'terminal / production',
            145,
            35
        );

        const codeLines = [
            'import { motion } from "motion/react";',
            '',
            'const developer = {',
            '  name: "Jamsle Porcena",',
            '  role: "Web Developer",',
            '  location: "Dominican Republic",',
            '  stack: ["React", "Three.js", "Next.js"],',
            '',
            '  design: {',
            '    style: "Premium Emerald Glass",',
            '    performance: "Optimized",',
            '  },',
            '',
            '  createExperience() {',
            '    return new DigitalExperience();',
            '  }',
            '};',
            '',
            'export default developer;'
        ];

        codeLines.forEach((line, index) => {
            const y = 105 + index * 29;

            ctx.font = '19px monospace';
            ctx.fillStyle = '#52636a';

            ctx.fillText(
                String(index + 1).padStart(2, '0'),
                28,
                y
            );

            ctx.fillStyle = line.includes('const') ||
                line.includes('import') ||
                line.includes('export')
                ? '#8eb69b'
                : line.includes('"')
                    ? '#c4a77a'
                    : '#c1ceca';

            ctx.fillText(line, 85, y);
        });

        const texture = new THREE.CanvasTexture(textureCanvas);
        texture.encoding = THREE.sRGBEncoding;

        return texture;
    }

    // ==========================================
    // MONITORES
    // ==========================================

    function buildMonitors() {
        const monitorGroup = new THREE.Group();
        scene.add(monitorGroup);

        const monitorData = [
            {
                x: -2.05,
                y: 2.72,
                width: 1.65,
                height: 1.2,
                rotation: 0.12,
                type: 1
            },
            {
                x: 0,
                y: 2.9,
                width: 2.55,
                height: 1.65,
                rotation: 0,
                type: 0
            },
            {
                x: 2.05,
                y: 2.72,
                width: 1.65,
                height: 1.2,
                rotation: -0.12,
                type: 2
            }
        ];

        monitorData.forEach((data, index) => {
            const frame = addBox(
                data.width,
                data.height,
                0.13,
                materials.black,
                data.x,
                data.y,
                -2.35,
                monitorGroup
            );

            frame.rotation.y = data.rotation;

            const texture = createCodeTexture(data.type);

            const screen = new THREE.Mesh(
                new THREE.PlaneGeometry(
                    data.width - 0.13,
                    data.height - 0.13
                ),
                new THREE.MeshBasicMaterial({
                    map: texture,
                    toneMapped: false
                })
            );

            screen.position.set(
                data.x,
                data.y,
                -2.277
            );

            screen.rotation.y = data.rotation;
            monitorGroup.add(screen);

            // Soporte
            addBox(
                0.12,
                0.58,
                0.12,
                materials.metal,
                data.x,
                2.12,
                -2.3,
                monitorGroup
            );

            addBox(
                0.62,
                0.07,
                0.4,
                materials.black,
                data.x,
                1.78,
                -2.3,
                monitorGroup
            );
        });

        // Animación ambiental casi imperceptible
        animatedObjects.push({
            update(time) {
                monitorGroup.position.y =
                    Math.sin(time * 0.45) * 0.008;
            }
        });
    }

    // ==========================================
    // TORRE PC
    // ==========================================

    function buildPC() {
        const pc = new THREE.Group();
        scene.add(pc);

        // Torre
        addBox(
            0.82, 1.55, 0.9,
            materials.black,
            2.2, 2.5, -0.65,
            pc
        );

        // Cristal frontal
        addBox(
            0.72, 1.38, 0.025,
            materials.emerald,
            2.2, 2.5, -0.18,
            pc
        );

        // Contorno metálico
        addBox(
            0.025, 1.4, 0.035,
            materials.metal,
            1.83, 2.5, -0.15,
            pc
        );

        // Ventiladores animados
        const fanGroup = new THREE.Group();
        fanGroup.position.set(2.2, 2.5, -0.12);
        pc.add(fanGroup);

        const fanMaterial = new THREE.MeshBasicMaterial({
            color: 0x8eb69b,
            toneMapped: false
        });

        [2.05, 2.5, 2.95].forEach(y => {
            const fan = new THREE.Mesh(
                new THREE.TorusGeometry(0.145, 0.018, 8, 24),
                fanMaterial
            );

            fan.position.set(0, y - 2.5, 0.025);
            fanGroup.add(fan);

            for (let i = 0; i < 4; i++) {
                const blade = addBox(
                    0.025, 0.12, 0.018,
                    materials.metal,
                    0, 0, 0,
                    fan
                );

                blade.position.y = 0.07;
                blade.rotation.z = i * Math.PI / 2;
            }
        });

        animatedObjects.push({
            update(time) {
                fanGroup.rotation.z = time * 1.5;
            }
        });

        // Luz interior tenue
        addLight(
            0x235347,
            0.65,
            2.5,
            2.2, 2.55, -0.05
        );
    }

    // ==========================================
    // TECLADO, MOUSE Y AURICULARES
    // ==========================================

    function buildAccessories() {
        // Teclado
        addBox(
            1.65, 0.075, 0.52,
            materials.black,
            -0.45, 1.79, -0.75
        );

        const keyMaterial = new THREE.MeshStandardMaterial({
            color: 0x687a70,
            roughness: 0.6
        });

        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 14; col++) {
                addBox(
                    0.075, 0.025, 0.075,
                    keyMaterial,
                    -1.2 + col * 0.115,
                    1.84,
                    -0.94 + row * 0.105
                );
            }
        }

        // Mouse
        const mouse = new THREE.Mesh(
            new THREE.SphereGeometry(0.16, 20, 16),
            materials.black
        );

        mouse.scale.set(0.8, 0.48, 1.3);
        mouse.position.set(0.85, 1.83, -0.76);
        scene.add(mouse);

        // Mousepad
        addBox(
            0.95, 0.025, 0.8,
            materials.fabric,
            1.05, 1.755, -0.8
        );

        // Auriculares
        const headphones = new THREE.Group();
        headphones.position.set(-1.85, 1.78, -0.75);
        headphones.rotation.y = -0.2;
        scene.add(headphones);

        const band = new THREE.Mesh(
            new THREE.TorusGeometry(
                0.27, 0.035, 12, 32, Math.PI
            ),
            materials.black
        );

        band.rotation.z = Math.PI;
        band.position.y = 0.23;
        headphones.add(band);

        [-0.26, 0.26].forEach(x => {
            const ear = addCylinder(
                0.105, 0.105, 0.12,
                materials.black,
                x, 0.03, 0,
                headphones
            );

            ear.rotation.z = Math.PI / 2;

            addCylinder(
                0.07, 0.07, 0.125,
                materials.emerald,
                x, 0.03, 0.01,
                headphones
            ).rotation.z = Math.PI / 2;
        });

        animatedObjects.push({
            update(time) {
                headphones.rotation.z =
                    Math.sin(time * 0.65) * 0.025;
            }
        });
    }

    // ==========================================
    // LIBRERO Y DECORACIÓN
    // ==========================================

    function buildBookshelf() {
        const shelf = new THREE.Group();
        shelf.position.set(-4.65, 0, -4.5);
        scene.add(shelf);

        // Estructura
        addBox(
            1.75, 4.1, 0.45,
            materials.black,
            0, 2.05, 0,
            shelf
        );

        // Repisas
        [0.5, 1.5, 2.5, 3.5].forEach(y => {
            addBox(
                1.65, 0.07, 0.6,
                materials.wood,
                0, y, 0.18,
                shelf
            );
        });

        // Libros
        const bookColors = [
            0x235347,
            0x52675c,
            0x26343b,
            0x777d70,
            0x17231f,
            0x8a7960
        ];

        [0.85, 1.85, 2.85].forEach(y => {
            for (let i = 0; i < 5; i++) {
                const height = 0.38 + (i % 3) * 0.13;

                const book = addBox(
                    0.19,
                    height,
                    0.28,
                    new THREE.MeshStandardMaterial({
                        color: bookColors[i],
                        roughness: 0.88
                    }),
                    -0.62 + i * 0.27,
                    y + height / 2,
                    0.13,
                    shelf
                );

                book.rotation.z =
                    i % 2 === 0 ? 0.025 : -0.025;

                // Lomo decorativo
                addBox(
                    0.12,
                    0.018,
                    0.012,
                    materials.greenGlow,
                    book.position.x,
                    book.position.y,
                    0.28,
                    shelf
                );
            }
        });

        // Pequeña planta decorativa
        const pot = addCylinder(
            0.15, 0.19, 0.28,
            materials.metal,
            0, 3.65, 0.18,
            shelf
        );

        const leaves = new THREE.Group();
        leaves.position.set(0, 3.85, 0.18);
        shelf.add(leaves);

        for (let i = 0; i < 6; i++) {
            const leaf = addSphere(
                0.085,
                materials.emerald,
                Math.cos(i) * 0.13,
                0.12 + (i % 2) * 0.08,
                Math.sin(i) * 0.13,
                leaves
            );

            leaf.scale.set(0.65, 1.8, 0.65);
            leaf.rotation.z = i * 0.6;
        }
    }

    // ==========================================
    // SILLA DE TRABAJO
    // ==========================================

    function buildChair() {
        const chair = new THREE.Group();
        chair.position.set(0, 0, 0.6);
        scene.add(chair);

        // Base
        addCylinder(
            0.42, 0.42, 0.1,
            materials.black,
            0, 0.42, 0.3,
            chair
        );

        // Columna
        addCylinder(
            0.055, 0.055, 0.72,
            materials.metal,
            0, 0.75, 0.3,
            chair
        );

        // Asiento
        addBox(
            1.05, 0.2, 0.9,
            materials.fabric,
            0, 1.15, 0.3,
            chair
        );

        // Respaldo
        const back = addBox(
            1.05, 1.5, 0.2,
            materials.fabric,
            0, 1.95, 0.68,
            chair
        );

        back.rotation.x = -0.08;

        // Detalle del respaldo
        addBox(
            0.65, 0.055, 0.025,
            materials.emerald,
            0, 2.15, 0.56,
            chair
        );

        // Brazos
        [-0.62, 0.62].forEach(x => {
            addBox(
                0.08, 0.48, 0.08,
                materials.black,
                x, 1.35, 0.25,
                chair
            );

            addBox(
                0.12, 0.07, 0.6,
                materials.black,
                x, 1.58, 0.3,
                chair
            );
        });
    }

    // ==========================================
    // LÁMPARA DE ESCRITORIO
    // ==========================================

    function buildLamp() {
        const lamp = new THREE.Group();
        lamp.position.set(-2.2, 1.75, -1.1);
        scene.add(lamp);

        addCylinder(
            0.22, 0.22, 0.045,
            materials.metal,
            0, 0, 0,
            lamp
        );

        const arm = addCylinder(
            0.025, 0.025, 0.72,
            materials.metal,
            0.08, 0.36, 0,
            lamp
        );

        arm.rotation.z = -0.35;

        const head = new THREE.Mesh(
            new THREE.ConeGeometry(0.18, 0.3, 24, 1, true),
            materials.black
        );

        head.position.set(0.2, 0.72, 0);
        head.rotation.z = Math.PI;
        lamp.add(head);

        addLight(
            0x8eb69b,
            0.32,
            1.7,
            -2, 2.35, -0.9
        );
    }

    // ==========================================
    // ILUMINACIÓN CINEMATOGRÁFICA
    // ==========================================

    function buildLighting() {
        // Luz ambiental mínima.
        // Mantiene las sombras profundas.
        const ambient = new THREE.AmbientLight(
            0x9aaca2,
            0.16
        );

        scene.add(ambient);

        // Luz principal muy controlada
        const keyLight = new THREE.DirectionalLight(
            0xc4d2ca,
            0.42
        );

        keyLight.position.set(-3, 6, 4);
        keyLight.castShadow = true;

        keyLight.shadow.mapSize.width = 1024;
        keyLight.shadow.mapSize.height = 1024;

        keyLight.shadow.camera.near = 0.5;
        keyLight.shadow.camera.far = 18;

        keyLight.shadow.bias = -0.0005;

        scene.add(keyLight);

        // Acento esmeralda posterior
        addLight(
            0x235347,
            0.85,
            7,
            -3, 3.5, -4
        );

        // Contraluz lateral discreta
        addLight(
            0x8eb69b,
            0.3,
            5,
            3, 3, -4.5
        );
    }

    // ==========================================
    // CONSTRUCCIÓN
    // ==========================================

    buildRoom();
    buildDesk();
    buildMonitors();
    buildPC();
    buildAccessories();
    buildBookshelf();
    buildChair();
    buildLamp();
    buildLighting();

    // ==========================================
    // CÁMARA
    // ==========================================

    const isMobile = window.innerWidth < 768;

    camera.position.set(
        isMobile ? 0 : 0.25,
        isMobile ? 3.35 : 3.2,
        isMobile ? 12.8 : 11.6
    );

    camera.lookAt(0, 2.15, -1.6);

    const initialCamera = {
        x: camera.position.x,
        y: camera.position.y
    };

    const pointer = {
        x: 0,
        y: 0
    };

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    // ==========================================
    // PARALLAX
    // ==========================================

    function onPointerMove(event) {
        pointer.x = (
            event.clientX / window.innerWidth - 0.5
        );

        pointer.y = (
            event.clientY / window.innerHeight - 0.5
        );
    }

    if (!reducedMotion) {
        window.addEventListener(
            'pointermove',
            onPointerMove,
            { passive: true }
        );
    }

    // ==========================================
    // ANIMACIÓN
    // ==========================================

    const clock = new THREE.Clock();

    let animationId = null;
    let isVisible = !document.hidden;
    let destroyed = false;

    function animate() {
        if (!isVisible || destroyed) return;

        animationId = requestAnimationFrame(animate);

        const time = clock.getElapsedTime();

        if (!reducedMotion) {
            // Movimiento cinematográfico de cámara
            const targetX =
                initialCamera.x + pointer.x * 0.2;

            const targetY =
                initialCamera.y - pointer.y * 0.09;

            camera.position.x +=
                (targetX - camera.position.x) * 0.025;

            camera.position.y +=
                (targetY - camera.position.y) * 0.025;

            // Animaciones ambientales
            animatedObjects.forEach(object => {
                object.update(time);
            });
        }

        camera.lookAt(0, 2.15, -1.6);

        renderer.render(scene, camera);
    }

    function startAnimation() {
        if (animationId !== null || destroyed) return;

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

    // ==========================================
    // VISIBILIDAD
    // ==========================================

    function onVisibilityChange() {
        if (document.hidden) {
            stopAnimation();
        } else {
            startAnimation();
        }
    }

    document.addEventListener(
        'visibilitychange',
        onVisibilityChange
    );

    // ==========================================
    // RESPONSIVE
    // ==========================================

    function onResize() {
        if (destroyed) return;

        const width = window.innerWidth;
        const height = window.innerHeight;

        camera.aspect = width / height;
        camera.fov = width < 768 ? 49 : 43;

        camera.updateProjectionMatrix();

        renderer.setSize(width, height);

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 1.5)
        );
    }

    window.addEventListener('resize', onResize);

    // ==========================================
    // INICIALIZACIÓN
    // ==========================================

    startAnimation();

    // ==========================================
    // DIAGNÓSTICO Y LIMPIEZA
    // ==========================================

    window.portfolioRoom3D = {
        scene,
        camera,
        renderer,

        destroy() {
            if (destroyed) return;

            destroyed = true;
            stopAnimation();

            window.removeEventListener(
                'pointermove',
                onPointerMove
            );

            window.removeEventListener(
                'resize',
                onResize
            );

            document.removeEventListener(
                'visibilitychange',
                onVisibilityChange
            );

            scene.traverse(object => {
                if (!object.isMesh) return;

                object.geometry.dispose();

                if (Array.isArray(object.material)) {
                    object.material.forEach(material => {
                        if (material.map) material.map.dispose();
                        material.dispose();
                    });
                } else {
                    if (object.material.map) {
                        object.material.map.dispose();
                    }

                    object.material.dispose();
                }
            });

            renderer.dispose();
        }
    };

})();
