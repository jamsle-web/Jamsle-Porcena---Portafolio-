/* ==========================================
   JAMSLE PORCENA — CINEMATIC DEVELOPER STUDIO
   Three.js · Dark Premium · Interactive Emerald
   ========================================== */

(() => {
    'use strict';

    const canvas = document.querySelector('#webgl-canvas');
    if (!canvas || !window.THREE) return;

    const THREE = window.THREE;

    // ==========================================
    // ESCENA Y RENDERER
    // ==========================================

    const scene = new THREE.Scene();
    scene.background = null;
    scene.fog = new THREE.FogExp2(0x050608, 0.035);

    const camera = new THREE.PerspectiveCamera(
        43, window.innerWidth / window.innerHeight, 0.1, 100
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
            color: 0x080a0c, roughness: 0.98
        }),
        floor: new THREE.MeshStandardMaterial({
            color: 0x07090b, roughness: 0.95
        }),
        wood: new THREE.MeshStandardMaterial({
            color: 0x171c1a, roughness: 0.78
        }),
        black: new THREE.MeshStandardMaterial({
            color: 0x050607, roughness: 0.58, metalness: 0.2
        }),
        metal: new THREE.MeshStandardMaterial({
            color: 0x303a38, roughness: 0.42, metalness: 0.72
        }),
        emerald: new THREE.MeshStandardMaterial({
            color: 0x15382e, roughness: 0.65, metalness: 0.15
        }),
        greenGlow: new THREE.MeshStandardMaterial({
            color: 0x8eb69b,
            emissive: 0x235347,
            emissiveIntensity: 0.32
        }),
        fabric: new THREE.MeshStandardMaterial({
            color: 0x111514, roughness: 0.95
        }),
        white: new THREE.MeshStandardMaterial({
            color: 0x9ca9a2, roughness: 0.7
        })
    };

    const animatedObjects = [];

   // ==========================================
// SISTEMAS INTERACTIVOS DE LA HABITACIÓN
// ==========================================

const monitorSystems = [];
const rgbLights = [];
const rgbAmbientLights = [];

let pcPowerSystem = null;
let roomLightingSystem = null;
let roomControlUI = null;
let deskAccentLight = null;

let rgbMode = 0;


const rgbPalettes = [
    { name: 'Emerald', color: 0x00e676 },
    { name: 'Ice Blue', color: 0x39d5bb },
    { name: 'Violet', color: 0xb58cff },
    { name: 'Red', color: 0xff3b5c },
    { name: 'White', color: 0xffffff }
];


    // ==========================================
    // UTILIDADES
    // ==========================================

    function addBox(w, h, d, material, x, y, z, parent = scene) {
        const mesh = new THREE.Mesh(
            new THREE.BoxGeometry(w, h, d),
            material
        );
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        parent.add(mesh);
        return mesh;
    }

    function addCylinder(rt, rb, h, material, x, y, z, parent = scene) {
        const mesh = new THREE.Mesh(
            new THREE.CylinderGeometry(rt, rb, h, 24),
            material
        );
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        parent.add(mesh);
        return mesh;
    }

    function addSphere(radius, material, x, y, z, parent = scene) {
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
        const light = new THREE.PointLight(color, intensity, distance);
        light.position.set(x, y, z);
        scene.add(light);
        return light;
    }

    // ==========================================
    // HABITACIÓN
    // ==========================================

    function buildRoom() {
        addBox(13, 0.2, 11, materials.floor, 0, -0.12, -1);
        addBox(12, 7, 0.18, materials.wall, 0, 3.4, -5.7);

        for (let i = -5; i <= 5; i += 1.25) {
            addBox(0.018, 5.8, 0.025, materials.black, i, 3.2, -5.59);
        }

        addBox(11.8, 0.035, 0.04, materials.emerald, 0, 0.08, -5.57);
        addBox(0.12, 5.5, 5.5, materials.wall, -6, 2.7, -2.9);

        [-5.7, -5.4].forEach(x => {
            addBox(0.035, 4.5, 0.035, materials.metal, x, 2.7, -3);
        });
    }

    // ==========================================
    // ESCRITORIO
    // ==========================================

    function buildDesk() {
        const desk = new THREE.Group();
        scene.add(desk);

        addBox(5.5, 0.16, 1.9, materials.wood, 0, 1.65, -1.65, desk);
        addBox(5.45, 0.035, 0.035, materials.emerald, 0, 1.57, -0.68, desk);

        [-2.35, 2.35].forEach(x => {
            [-2.35, -1].forEach(z => {
                addBox(0.09, 1.5, 0.09, materials.metal, x, 0.85, z, desk);
            });
        });

        addBox(4.6, 0.07, 0.07, materials.black, 0, 0.48, -1.65, desk);

        addBox(0.72, 0.55, 1.15, materials.black, -2.05, 1.27, -1.7, desk);
        addBox(0.12, 0.035, 0.035, materials.metal, -2.05, 1.38, -1.1, desk);

        deskAccentLight = addLight(0x235347, 0.38, 3, 0, 1.35, -0.7);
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
        ctx.fillStyle = '#101a1c';
        ctx.fillRect(0, 0, 1024, 54);

        ['#d97777', '#d9b56c', '#8eb69b'].forEach((color, index) => {
            ctx.beginPath();
            ctx.fillStyle = color;
            ctx.arc(25 + index * 28, 27, 8, 0, Math.PI * 2);
            ctx.fill();
        });

        ctx.fillStyle = '#8eb69b';
        ctx.font = '22px monospace';

        ctx.fillText(
            type === 0 ? 'jamsle-portfolio / main.tsx' :
            type === 1 ? 'developer-studio / design.css' :
            'terminal / production',
            145, 35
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
            ctx.fillText(String(index + 1).padStart(2, '0'), 28, y);

            ctx.fillStyle =
                line.includes('const') || line.includes('import') || line.includes('export')
                    ? '#8eb69b'
                    : line.includes('"') ? '#c4a77a' : '#c1ceca';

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
        { x: -2.05, y: 2.72, width: 1.65, height: 1.2, rotation: 0.12, type: 1 },
        { x: 0, y: 2.9, width: 2.55, height: 1.65, rotation: 0, type: 0 },
        { x: 2.05, y: 2.72, width: 1.65, height: 1.2, rotation: -0.12, type: 2 }
    ];

    monitorData.forEach((data, index) => {
        const frame = addBox(
            data.width, data.height, 0.13,
            materials.black, data.x, data.y, -2.35, monitorGroup
        );

        frame.rotation.y = data.rotation;

        const darkScreen = new THREE.Mesh(
            new THREE.PlaneGeometry(
                data.width - 0.13,
                data.height - 0.13
            ),
            new THREE.MeshBasicMaterial({
                color: 0x020405,
                toneMapped: false
            })
        );

        darkScreen.position.set(data.x, data.y, -2.274);
        darkScreen.rotation.y = data.rotation;
        darkScreen.visible = false;
        monitorGroup.add(darkScreen);

        const screen = new THREE.Mesh(
            new THREE.PlaneGeometry(
                data.width - 0.13,
                data.height - 0.13
            ),
            new THREE.MeshBasicMaterial({
                map: createCodeTexture(data.type),
                toneMapped: false
            })
        );

        screen.position.set(data.x, data.y, -2.268);
        screen.rotation.y = data.rotation;
        monitorGroup.add(screen);

        addBox(
            0.12, 0.58, 0.12,
            materials.metal, data.x, 2.12, -2.3, monitorGroup
        );

        addBox(
            0.62, 0.07, 0.4,
            materials.black, data.x, 1.78, -2.3, monitorGroup
        );

        monitorSystems.push({
            index,
            screen,
            darkScreen,
            enabled: true
        });
    });

    animatedObjects.push({
        update(time) {
            monitorGroup.position.y = Math.sin(time * 0.45) * 0.008;
        }
    });
}

    // ==========================================
    // TORRE NVIDIA — DEBAJO DEL ESCRITORIO
    // ==========================================

   
function buildPC() {
    const pc = new THREE.Group();

    // Ubicación bajo el escritorio, lado derecho.
    pc.position.set(1.45, 0.04, -1.55);
    scene.add(pc);

    const towerWidth = 0.76;
    const towerHeight = 1.38;
    const towerDepth = 0.82;

    // Chasis principal.
    addBox(
        towerWidth, towerHeight, towerDepth,
        materials.black,
        0, towerHeight / 2, 0,
        pc
    );

    // Panel de cristal frontal.
    const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x10221c,
        roughness: 0.18,
        metalness: 0.25,
        transparent: true,
        opacity: 0.82
    });

    addBox(
        towerWidth - 0.08,
        towerHeight - 0.12,
        0.025,
        glassMaterial,
        0, towerHeight / 2, towerDepth / 2 + 0.014,
        pc
    );

    // Perfiles metálicos.
    [-1, 1].forEach(side => {
        addBox(
            0.025, towerHeight - 0.06, 0.035,
            materials.metal,
            side * (towerWidth / 2 - 0.025),
            towerHeight / 2,
            towerDepth / 2 + 0.035,
            pc
        );
    });

    // Base y panel superior.
    addBox(
        0.8, 0.045, 0.86,
        materials.metal,
        0, 0.025, 0,
        pc
    );

    addBox(
        0.76, 0.035, 0.82,
        materials.metal,
        0, towerHeight - 0.015, 0,
        pc
    );

    // Ventiladores frontales.
    const fanGroup = new THREE.Group();
    fanGroup.position.set(0, 0, towerDepth / 2 + 0.055);
    pc.add(fanGroup);

    const fanRingMaterial = new THREE.MeshBasicMaterial({
        color: rgbPalettes[rgbMode].color,
        toneMapped: false,
        transparent: true,
        opacity: 1
    });

    // Registrar material para el futuro control RGB.
    rgbLights.push(fanRingMaterial);

    const fanCenters = [0.35, 0.69, 1.03];

    fanCenters.forEach(y => {
        const fan = new THREE.Group();
        fan.position.y = y;
        fanGroup.add(fan);

        const ring = new THREE.Mesh(
            new THREE.TorusGeometry(0.115, 0.012, 8, 32),
            fanRingMaterial
        );

        fan.add(ring);

        for (let i = 0; i < 5; i++) {
            const blade = addBox(
                0.025, 0.095, 0.012,
                materials.metal,
                0, 0.045, 0.006,
                fan
            );

            blade.rotation.z = i * Math.PI * 2 / 5;
        }

        addSphere(
            0.025,
            materials.metal,
            0, 0, 0.018,
            fan
        );
    });

    // Insignia NVIDIA.
    const badgeCanvas = document.createElement('canvas');
    badgeCanvas.width = 512;
    badgeCanvas.height = 128;

    const ctx = badgeCanvas.getContext('2d');
    ctx.clearRect(0, 0, 512, 128);
    ctx.fillStyle = '#8eb69b';
    ctx.font = 'bold 54px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('NVIDIA', 256, 82);

    const badgeTexture = new THREE.CanvasTexture(badgeCanvas);
    badgeTexture.encoding = THREE.sRGBEncoding;

    const badgeMaterial = new THREE.MeshBasicMaterial({
        map: badgeTexture,
        transparent: true,
        toneMapped: false
    });

    const badge = new THREE.Mesh(
        new THREE.PlaneGeometry(0.48, 0.12),
        badgeMaterial
    );

    badge.position.set(0, 0.17, towerDepth / 2 + 0.06);
    pc.add(badge);

    // Iluminación interna.
    const pcLight = new THREE.PointLight(
        rgbPalettes[rgbMode].color,
        0.45,
        1.4
    );

    pcLight.position.set(0, 0.75, 0.1);
    pc.add(pcLight);

    // Botón frontal de encendido.
    const powerButtonMaterial = new THREE.MeshStandardMaterial({
        color: 0x26332e,
        emissive: rgbPalettes[rgbMode].color,
        emissiveIntensity: 1.2,
        metalness: 0.6,
        roughness: 0.35
    });

    rgbLights.push(powerButtonMaterial);

    const powerButton = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.035, 0.018, 24),
        powerButtonMaterial
    );

    powerButton.rotation.x = Math.PI / 2;

    powerButton.position.set(
        0.29,
        towerHeight - 0.12,
        towerDepth / 2 + 0.035
    );

    pc.add(powerButton);

    // Estado central del PC.
    pcPowerSystem = {
        enabled: true,
        intensity: 1,
        targetIntensity: 1,
        fanGroup,
        fanRingMaterial,
        pcLight,
        powerButtonMaterial,
        powerButton,
        badge,
        badgeTexture,
        badgeMaterial,
        pc
    };

    // Animación y transición de encendido.
    animatedObjects.push({
        update(time, delta) {
            const state = pcPowerSystem;

            if (!state) return;

            // Suavizado de iluminación.
            const smoothing = 1 - Math.exp(-delta * 5);

            state.intensity += (
                state.targetIntensity - state.intensity
            ) * smoothing;

            // Ventiladores: giran únicamente cuando el PC está encendido.
            if (state.enabled) {
                state.fanGroup.children.forEach((fan, index) => {
                    const direction = index % 2 === 0 ? 1 : -1;

                    fan.rotation.z += direction * delta * 2.2;
                });
            }

            // Luz interna progresiva.
            state.pcLight.intensity = state.intensity * 0.45;

            // Brillo de los ventiladores.
            state.fanRingMaterial.opacity = state.intensity;

            // Indicador frontal.
            state.powerButtonMaterial.emissiveIntensity =
                state.intensity * 1.2;
        }
    });
}


    // ==========================================
    // TECLADO, MOUSE Y AURICULARES
    // ==========================================

    function buildAccessories() {
        addBox(1.65, 0.075, 0.52, materials.black, -0.45, 1.79, -0.75);

        const keyMaterial = new THREE.MeshStandardMaterial({
            color: 0x687a70, roughness: 0.6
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

        const mouse = new THREE.Mesh(
            new THREE.SphereGeometry(0.16, 20, 16),
            materials.black
        );

        mouse.scale.set(0.8, 0.48, 1.3);
        mouse.position.set(0.85, 1.83, -0.76);
        scene.add(mouse);

        addBox(0.95, 0.025, 0.8, materials.fabric, 1.05, 1.755, -0.8);

        const headphones = new THREE.Group();
        headphones.position.set(-1.85, 1.78, -0.75);
        headphones.rotation.y = -0.2;
        scene.add(headphones);

        const band = new THREE.Mesh(
            new THREE.TorusGeometry(0.27, 0.035, 12, 32, Math.PI),
            materials.black
        );

        band.rotation.z = Math.PI;
        band.position.y = 0.23;
        headphones.add(band);

        [-0.26, 0.26].forEach(x => {
            const ear = addCylinder(
                0.105, 0.105, 0.12,
                materials.black, x, 0.03, 0, headphones
            );
            ear.rotation.z = Math.PI / 2;

            addCylinder(
                0.07, 0.07, 0.125,
                materials.emerald, x, 0.03, 0.01, headphones
            ).rotation.z = Math.PI / 2;
        });

        animatedObjects.push({
            update(time) {
                headphones.rotation.z = Math.sin(time * 0.65) * 0.025;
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

        addBox(1.75, 4.1, 0.45, materials.black, 0, 2.05, 0, shelf);

        [0.5, 1.5, 2.5, 3.5].forEach(y => {
            addBox(1.65, 0.07, 0.6, materials.wood, 0, y, 0.18, shelf);
        });

        const bookColors = [
            0x235347, 0x52675c, 0x26343b,
            0x777d70, 0x17231f, 0x8a7960
        ];

        [0.85, 1.85, 2.85].forEach(y => {
            for (let i = 0; i < 5; i++) {
                const height = 0.38 + (i % 3) * 0.13;

                const book = addBox(
                    0.19, height, 0.28,
                    new THREE.MeshStandardMaterial({
                        color: bookColors[i], roughness: 0.88
                    }),
                    -0.62 + i * 0.27,
                    y + height / 2,
                    0.13,
                    shelf
                );

                book.rotation.z = i % 2 === 0 ? 0.025 : -0.025;

                addBox(
                    0.12, 0.018, 0.012,
                    materials.greenGlow,
                    book.position.x,
                    book.position.y,
                    0.28,
                    shelf
                );
            }
        });

        addCylinder(0.15, 0.19, 0.28, materials.metal, 0, 3.65, 0.18, shelf);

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
    // SILLA
    // ==========================================

    function buildChair() {
        const chair = new THREE.Group();
        chair.position.set(0, 0, 0.6);
        scene.add(chair);

        addCylinder(0.42, 0.42, 0.1, materials.black, 0, 0.42, 0.3, chair);
        addCylinder(0.055, 0.055, 0.72, materials.metal, 0, 0.75, 0.3, chair);

        addBox(1.05, 0.2, 0.9, materials.fabric, 0, 1.15, 0.3, chair);

        const back = addBox(
            1.05, 1.5, 0.2,
            materials.fabric, 0, 1.95, 0.68, chair
        );
        back.rotation.x = -0.08;

        addBox(0.65, 0.055, 0.025, materials.emerald, 0, 2.15, 0.56, chair);

        [-0.62, 0.62].forEach(x => {
            addBox(0.08, 0.48, 0.08, materials.black, x, 1.35, 0.25, chair);
            addBox(0.12, 0.07, 0.6, materials.black, x, 1.58, 0.3, chair);
        });
    }

    // ==========================================
    // LÁMPARA INDUSTRIAL INTERACTIVA
    // ==========================================

    let lampInteraction = null;

    function buildLamp() {
        const lamp = new THREE.Group();

        // Sustituye el objeto anterior en el lado izquierdo.
        lamp.position.set(-2.15, 1.75, -1.12);
        scene.add(lamp);

        const lampMetal = new THREE.MeshStandardMaterial({
            color: 0x424b47,
            metalness: 0.82,
            roughness: 0.3
        });

        const darkMetal = new THREE.MeshStandardMaterial({
            color: 0x111714,
            metalness: 0.72,
            roughness: 0.38
        });

        const bulbMaterial = new THREE.MeshStandardMaterial({
            color: 0xffd9a1,
            emissive: 0xffa94d,
            emissiveIntensity: 0.05,
            roughness: 0.2
        });

        // Base circular
        const base = addCylinder(
            0.22, 0.25, 0.055,
            darkMetal, 0, 0.03, 0, lamp
        );

        // Articulación inferior
        const joint = addSphere(0.065, lampMetal, 0, 0.09, 0, lamp);

        // Brazo inferior
        const lowerArm = addCylinder(
            0.025, 0.025, 0.48,
            lampMetal, 0.11, 0.32, 0, lamp
        );
        lowerArm.rotation.z = -0.32;

        // Bisagra
        addSphere(0.055, darkMetal, 0.25, 0.53, 0, lamp);

        // Brazo superior
        const upperArm = addCylinder(
            0.022, 0.022, 0.42,
            lampMetal, 0.37, 0.68, 0, lamp
        );
        upperArm.rotation.z = 0.58;
       
// Cabezal articulado — orientación correcta hacia abajo
const headGroup = new THREE.Group();
headGroup.position.set(0.49, 0.82, 0);
headGroup.rotation.set(0, 0, 0);
lamp.add(headGroup);

        // Pantalla cónica exterior
        const shade = new THREE.Mesh(
            new THREE.CylinderGeometry(0.09, 0.23, 0.27, 32, 1, true),
            darkMetal
        );
        shade.castShadow = true;
        headGroup.add(shade);

        // Borde inferior metálico
        const rim = new THREE.Mesh(
            new THREE.TorusGeometry(0.225, 0.014, 8, 32),
            lampMetal
        );
        rim.rotation.x = Math.PI / 2;
        rim.position.y = -0.135;
        headGroup.add(rim);

        // Bombilla
        const bulb = addSphere(
            0.075, bulbMaterial, 0, -0.105, 0, headGroup
        );

        // Difusor cálido
        const diffuser = new THREE.Mesh(
            new THREE.CircleGeometry(0.17, 32),
            new THREE.MeshBasicMaterial({
                color: 0xffd49a,
                transparent: true,
                opacity: 0.18,
                side: THREE.DoubleSide,
                depthWrite: false
            })
        );
        diffuser.rotation.x = -Math.PI / 2;
        diffuser.position.y = -0.145;
        headGroup.add(diffuser);

        // Luz real sobre la superficie del escritorio
        const warmLight = new THREE.SpotLight(
            0xffc982, 0, 5, Math.PI / 4, 0.55, 1.5
        );

        warmLight.position.set(
            lamp.position.x + 0.49,
            lamp.position.y + 0.65,
            lamp.position.z
        );

        warmLight.target.position.set(-1.45, 1.62, -0.95);
        warmLight.castShadow = true;
        warmLight.shadow.mapSize.width = 512;
        warmLight.shadow.mapSize.height = 512;

        scene.add(warmLight);
        scene.add(warmLight.target);

        // Luz de proximidad para iluminar la bombilla y el escritorio
        const warmFill = new THREE.PointLight(
            0xffb96f, 0, 2.5
        );

        warmFill.position.set(
            lamp.position.x + 0.48,
            lamp.position.y + 0.5,
            lamp.position.z
        );

        scene.add(warmFill);

        // Superficie de luz suave debajo de la pantalla
        const glowMaterial = new THREE.MeshBasicMaterial({
            color: 0xffc982,
            transparent: true,
            opacity: 0,
            side: THREE.DoubleSide,
            depthWrite: false
        });

        const glow = new THREE.Mesh(
            new THREE.CircleGeometry(0.55, 40),
            glowMaterial
        );

        glow.rotation.x = -Math.PI / 2;
        glow.position.set(-1.48, 1.742, -0.98);
        scene.add(glow);

        // Todos los elementos de la lámpara responden al clic.
        const clickableParts = [
            base, joint, lowerArm, upperArm,
            shade, rim, bulb, diffuser
        ];

        clickableParts.forEach(object => {
            object.userData.isInteractiveLamp = true;
        });

        lampInteraction = {
            enabled: false,
            intensity: 0,
            targetIntensity: 0,
            clickableParts,
            warmLight,
            warmFill,
            bulbMaterial,
            glowMaterial,
            headGroup,
            lamp
        };

        animatedObjects.push({
            update(time, delta) {
                const state = lampInteraction;
                if (!state) return;

                // Suavizado progresivo del encendido y apagado.
                const smoothing = 1 - Math.exp(-delta * 5);
                state.intensity += (
                    state.targetIntensity - state.intensity
                ) * smoothing;

                state.warmLight.intensity = state.intensity * 3.2;
                state.warmFill.intensity = state.intensity * 0.85;

                state.bulbMaterial.emissiveIntensity =
                    0.05 + state.intensity * 2.2;

                state.glowMaterial.opacity =
                    state.intensity * 0.15;

                // Pequeña variación orgánica, sin parpadeo agresivo.
                if (state.enabled) {
                    state.warmLight.intensity *=
                        1 + Math.sin(time * 1.3) * 0.012;
                }
            }
        });
    }

// ==========================================
// RGB AMBIENTAL — WALL WASH + DESK GLOW
// ==========================================

function buildAmbientRGB() {
    const ambientColor = new THREE.Color(
        rgbPalettes[rgbMode].color
    );

    const ambientPositions = [
        { x: -3.4, y: 3.4, z: -4.85 },
        { x: 0, y: 3.7, z: -4.85 },
        { x: 3.4, y: 3.4, z: -4.85 },
        { x: 0, y: 1.45, z: -2.55 }
    ];

    // Barras LED decorativas.
    const ledMaterial = new THREE.MeshStandardMaterial({
        color: ambientColor,
        emissive: ambientColor,
        emissiveIntensity: 2.2,
        roughness: 0.3,
        metalness: 0.1
    });

    const ledBars = [
        { width: 2.5, x: -3.4, y: 4.15, z: -5.48 },
        { width: 2.5, x: 0, y: 4.35, z: -5.48 },
        { width: 2.5, x: 3.4, y: 4.15, z: -5.48 }
    ];

    ledBars.forEach(bar => {
        const mesh = new THREE.Mesh(
            new THREE.BoxGeometry(bar.width, 0.025, 0.025),
            ledMaterial
        );

        mesh.position.set(bar.x, bar.y, bar.z);
        scene.add(mesh);
    });

    // Iluminación ambiental proyectada.
    ambientPositions.forEach((position, index) => {
        const light = new THREE.PointLight(
            ambientColor,
            index === 3 ? 1.1 : 1.5,
            index === 3 ? 4 : 5
        );

        light.position.set(
            position.x,
            position.y,
            position.z
        );

        scene.add(light);

        rgbAmbientLights.push({
            light,
            material: ledMaterial,
            baseIntensity: index === 3 ? 1.1 : 1.5
        });
    });
}

   
    // ==========================================
    // ILUMINACIÓN CINEMATOGRÁFICA
    // ==========================================

function buildLighting() {
    const ambientLight = new THREE.AmbientLight(0x9aaca2, 0.16);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xc4d2ca, 0.42);
    keyLight.position.set(-3, 6, 4);
    keyLight.castShadow = true;

    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.bias = -0.0005;

    scene.add(keyLight);

    const emeraldLight = new THREE.PointLight(0x235347, 0.85, 7);
    emeraldLight.position.set(-3, 3.5, -4);
    scene.add(emeraldLight);

    const secondaryLight = new THREE.PointLight(0x8eb69b, 0.3, 5);
    secondaryLight.position.set(3, 3, -4.5);
    scene.add(secondaryLight);

    const roomLights = [
        ambientLight,
        keyLight,
        emeraldLight,
        secondaryLight
    ];

    const roomBaseIntensities = [
        0.16,
        0.42,
        0.85,
        0.3
    ];

    // Incorporar la iluminación decorativa del escritorio
    if (deskAccentLight) {
        roomLights.push(deskAccentLight);
        roomBaseIntensities.push(0.38);
    }

    roomLightingSystem = {
        enabled: true,
        intensity: 1,
        targetIntensity: 1,
        lights: roomLights,
        baseIntensities: roomBaseIntensities
    };

    // Actualización suave de iluminación
    animatedObjects.push({
        update(time, delta) {
            if (!roomLightingSystem) return;

            const system = roomLightingSystem;
            const smoothing = 1 - Math.exp(-delta * 5);

            system.intensity +=
                (system.targetIntensity - system.intensity) * smoothing;

            system.lights.forEach((light, index) => {
                light.intensity =
                    system.baseIntensities[index] * system.intensity;
            });
        }
    });
}


    // ==========================================
    // CONSTRUCCIÓN DE LA ESCENA
    // ==========================================

    buildRoom();
    buildDesk();
    buildMonitors();
    buildPC();
    buildAccessories();
    buildBookshelf();
    buildChair();
    buildLamp();
    buildAmbientRGB();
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

    const pointer = { x: 0, y: 0 };

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    // ==========================================
    // PARALLAX
    // ==========================================

    function onPointerMove(event) {
        pointer.x = event.clientX / window.innerWidth - 0.5;
        pointer.y = event.clientY / window.innerHeight - 0.5;

        updateLampCursor(event);
    }

    if (!reducedMotion) {
        window.addEventListener('pointermove', onPointerMove, {
            passive: true
        });
    }

    // ==========================================
    // INTERACCIÓN DE LÁMPARA
    // ==========================================

    const raycaster = new THREE.Raycaster();
    const mouseNDC = new THREE.Vector2();

    let lampHovered = false;

    function getLampIntersection(event) {
        if (!lampInteraction) return false;

        const rect = canvas.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {
            return false;
        }

        mouseNDC.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouseNDC.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouseNDC, camera);

        const intersections = raycaster.intersectObjects(
            lampInteraction.clickableParts,
            false
        );

        return intersections.length > 0;
    }

    function updateLampCursor(event) {
        const hit = getLampIntersection(event);

        if (hit !== lampHovered) {
            lampHovered = hit;
            canvas.style.cursor = hit ? 'pointer' : '';
        }
    }

    function onLampClick(event) {
        // No interferir con enlaces, botones, inputs ni controles HTML.
        if (event.target.closest &&
            event.target.closest('a, button, input, textarea, select, label')) {
            return;
        }

        if (!getLampIntersection(event)) return;

        lampInteraction.enabled = !lampInteraction.enabled;
        lampInteraction.targetIntensity =
            lampInteraction.enabled ? 1 : 0;
    }

    window.addEventListener('click', onLampClick);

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

        const delta = Math.min(clock.getDelta(), 0.05);
        const time = clock.elapsedTime;

        if (!reducedMotion) {
            const targetX = initialCamera.x + pointer.x * 0.2;
            const targetY = initialCamera.y - pointer.y * 0.09;

            camera.position.x += (targetX - camera.position.x) * 0.025;
            camera.position.y += (targetY - camera.position.y) * 0.025;

            animatedObjects.forEach(object => {
                object.update(time, delta);
            });
        } else {
            animatedObjects.forEach(object => {
                object.update(time, delta);
            });
        }

        camera.lookAt(0, 2.15, -1.6);
        renderer.render(scene, camera);
    }

    function startAnimation() {
        if (animationId !== null || destroyed) return;

        isVisible = true;
        clock.start();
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

    document.addEventListener('visibilitychange', onVisibilityChange);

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
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    }

    window.addEventListener('resize', onResize);

    // ==========================================
    // INICIALIZACIÓN
    // ==========================================

    startAnimation();

    // ==========================================
    // DIAGNÓSTICO Y LIMPIEZA
    // ==========================================

function createRoomControlUI() {
    if (roomControlUI) return;

    const style = document.createElement('style');
    style.id = 'room-control-ui-styles';

    style.textContent = `
        #room-control-ui {
            position: fixed;
            right: 24px;
            bottom: 24px;
            z-index: 10000;
            width: 270px;
            color: #e8f3ed;
            font-family: Inter, sans-serif;
            pointer-events: auto;
        }

        #room-control-ui .control-panel {
            overflow: hidden;
            border: 1px solid rgba(142,182,155,.25);
            border-radius: 18px;
            background: rgba(8,17,16,.88);
            backdrop-filter: blur(22px);
            -webkit-backdrop-filter: blur(22px);
            box-shadow: 0 15px 55px rgba(0,0,0,.4),
                        0 0 25px rgba(35,83,71,.12);
        }

        #room-control-ui .panel-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 16px;
            border-bottom: 1px solid rgba(142,182,155,.13);
            cursor: grab;
            touch-action: none;
            user-select: none;
            -webkit-user-select: none;
        }

        #room-control-ui .panel-header.dragging {
            cursor: grabbing;
        }

        #room-control-ui .panel-heading {
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 1.4px;
            text-transform: uppercase;
        }

        #room-control-ui .panel-subtitle {
            margin-top: 4px;
            color: #8eb69b;
            font-size: 10px;
        }

        #room-control-ui button {
            font: inherit;
            cursor: pointer;
        }

        #room-control-ui .collapse-button {
            width: 30px;
            height: 30px;
            border: 1px solid rgba(142,182,155,.2);
            border-radius: 9px;
            background: rgba(255,255,255,.04);
            color: #d9eee1;
            touch-action: manipulation;
        }

        #room-control-ui .panel-content {
            padding: 14px;
        }

        #room-control-ui .control-section {
            margin-bottom: 15px;
        }

        #room-control-ui .section-title {
            margin-bottom: 9px;
            color: #8eb69b;
            font-size: 9px;
            font-weight: 700;
            letter-spacing: 1.5px;
            text-transform: uppercase;
        }

        #room-control-ui .control-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
        }

        #room-control-ui .control-button {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 6px;
            min-height: 42px;
            padding: 10px;
            border: 1px solid rgba(142,182,155,.14);
            border-radius: 11px;
            background: rgba(255,255,255,.035);
            color: #dce9e1;
            font-size: 11px;
            transition: background .2s ease, border-color .2s ease,
                        transform .2s ease;
        }

        #room-control-ui .control-button:hover {
            transform: translateY(-2px);
            border-color: rgba(142,182,155,.5);
            background: rgba(35,83,71,.22);
        }

        #room-control-ui .control-button.active {
            border-color: rgba(142,182,155,.5);
            background: rgba(35,83,71,.28);
        }

        #room-control-ui .status-dot {
            width: 7px;
            height: 7px;
            flex-shrink: 0;
            border-radius: 50%;
            background: #59645e;
        }

        #room-control-ui .active .status-dot {
            background: #65e6a1;
            box-shadow: 0 0 9px rgba(101,230,161,.75);
        }

        #room-control-ui .rgb-button {
            width: 100%;
            min-height: 43px;
            border: 1px solid rgba(142,182,155,.3);
            border-radius: 11px;
            background: linear-gradient(
                110deg,
                rgba(35,83,71,.42),
                rgba(142,182,155,.12)
            );
            color: #e8f3ed;
            font-size: 11px;
            font-weight: 600;
        }

        #room-control-ui .rgb-button:hover {
            border-color: #8eb69b;
        }

        #room-control-ui .panel-footer {
            padding-top: 10px;
            border-top: 1px solid rgba(142,182,155,.12);
            color: #789184;
            font-size: 9px;
            text-align: center;
        }

        #room-control-ui.collapsed .panel-content {
            display: none;
        }

        @media (max-width: 600px) {
            #room-control-ui {
                width: min(270px, calc(100vw - 24px));
            }
        }
    `;

    document.head.appendChild(style);

    const root = document.createElement('div');
    root.id = 'room-control-ui';

    root.innerHTML = `
        <div class="control-panel">
            <div class="panel-header">
                <div>
                    <div class="panel-heading">Room Controls</div>
                    <div class="panel-subtitle">Interactive environment</div>
                </div>
                <button class="collapse-button"
                        type="button"
                        data-action="collapse"
                        aria-label="Minimize controls">−</button>
            </div>

            <div class="panel-content">
                <div class="control-section">
                    <div class="section-title">Main systems</div>
                    <div class="control-grid">
                        <button class="control-button" data-action="lamp">
                            <span>Lamp</span><span class="status-dot"></span>
                        </button>
                        <button class="control-button" data-action="pc">
                            <span>PC Power</span><span class="status-dot"></span>
                        </button>
                        <button class="control-button" data-action="lighting">
                            <span>Room Lights</span><span class="status-dot"></span>
                        </button>
                        <button class="control-button" data-action="desk">
                            <span>Desk Accent</span><span class="status-dot"></span>
                        </button>
                    </div>
                </div>

                <div class="control-section">
                    <div class="section-title">Displays</div>
                    <div class="control-grid" id="room-monitor-controls"></div>
                </div>

                <div class="control-section">
                    <div class="section-title">RGB lighting</div>
                    <button class="rgb-button" data-action="rgb">
                        Change RGB Color · Emerald
                    </button>
                </div>

                <div class="panel-footer">
                    WILKYJAMS DEV · 3D ENVIRONMENT
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(root);
    roomControlUI = root;

    // ==========================================
    // GENERAR CONTROLES DE MONITORES
    // ==========================================

    const monitorContainer = root.querySelector(
        '#room-monitor-controls'
    );

    monitorSystems.forEach((monitor, index) => {
        const button = document.createElement('button');

        button.className = 'control-button';
        button.dataset.action = 'monitor';
        button.dataset.index = String(index);

        button.innerHTML = `
            <span>Monitor ${index + 1}</span>
            <span class="status-dot"></span>
        `;

        monitorContainer.appendChild(button);
    });

    // ==========================================
    // ACTUALIZAR ESTADOS VISUALES
    // ==========================================

    function updateStatus() {
        const states = {
            lamp: !!(lampInteraction && lampInteraction.enabled),
            pc: !!(pcPowerSystem && pcPowerSystem.enabled),
            lighting: !!(roomLightingSystem && roomLightingSystem.enabled),
            desk: !!(deskAccentLight && deskAccentLight.visible !== false)
        };

        Object.entries(states).forEach(([action, active]) => {
            const button = root.querySelector(
                `[data-action="${action}"]`
            );

            if (button) {
                button.classList.toggle('active', active);
            }
        });

        monitorSystems.forEach((monitor, index) => {
            const button = root.querySelector(
                `[data-action="monitor"][data-index="${index}"]`
            );

            if (button) {
                button.classList.toggle('active', !!monitor.enabled);
            }
        });
    }

    // ==========================================
    // EVENTOS DE LOS CONTROLES
    // ==========================================

    root.addEventListener('click', event => {
        const button = event.target.closest('button[data-action]');
        if (!button || !root.contains(button)) return;

        const action = button.dataset.action;
        const api = window.portfolioRoom3D;

        if (action === 'collapse') {
            root.classList.toggle('collapsed');

            button.textContent = root.classList.contains('collapsed')
                ? '+'
                : '−';

            return;
        }

        if (!api) return;

        if (action === 'lamp') api.toggleLamp();
        if (action === 'pc') api.togglePC();
        if (action === 'lighting') api.toggleRoomLighting();

        if (action === 'monitor') {
            api.toggleMonitor(Number(button.dataset.index));
        }

        if (action === 'desk' && deskAccentLight) {
            deskAccentLight.visible = !deskAccentLight.visible;
        }

        if (action === 'rgb') {
            const colorName = api.cycleRGB();

            button.textContent =
                `Change RGB Color · ${colorName || 'Custom'}`;
        }

        updateStatus();
    });

    // ==========================================
    // ARRASTRE DEL PANEL — MOUSE + TOUCH
    // ==========================================

    const dragHandle = root.querySelector('.panel-header');

    let isDragging = false;
    let activePointerId = null;
    let offsetX = 0;
    let offsetY = 0;

    dragHandle.addEventListener('pointerdown', event => {
        // No iniciar el arrastre desde el botón de contraer.
        if (event.target.closest('button')) return;

        if (event.button !== 0 && event.pointerType === 'mouse') {
            return;
        }

        const rect = root.getBoundingClientRect();

        isDragging = true;
        activePointerId = event.pointerId;

        offsetX = event.clientX - rect.left;
        offsetY = event.clientY - rect.top;

        // Liberar right y bottom para usar coordenadas left/top.
        root.style.left = `${rect.left}px`;
        root.style.top = `${rect.top}px`;
        root.style.right = 'auto';
        root.style.bottom = 'auto';

        dragHandle.classList.add('dragging');

        dragHandle.setPointerCapture(event.pointerId);

        event.preventDefault();
    });

    dragHandle.addEventListener('pointermove', event => {
        if (!isDragging || event.pointerId !== activePointerId) {
            return;
        }

        const panelWidth = root.offsetWidth;
        const panelHeight = root.offsetHeight;

        const maxX = Math.max(0, window.innerWidth - panelWidth);
        const maxY = Math.max(0, window.innerHeight - panelHeight);

        const nextX = Math.max(
            0,
            Math.min(event.clientX - offsetX, maxX)
        );

        const nextY = Math.max(
            0,
            Math.min(event.clientY - offsetY, maxY)
        );

        root.style.left = `${nextX}px`;
        root.style.top = `${nextY}px`;
    });

    function stopDragging(event) {
        if (!isDragging || event.pointerId !== activePointerId) {
            return;
        }

        isDragging = false;
        activePointerId = null;

        dragHandle.classList.remove('dragging');

        if (dragHandle.hasPointerCapture(event.pointerId)) {
            dragHandle.releasePointerCapture(event.pointerId);
        }
    }

    dragHandle.addEventListener('pointerup', stopDragging);
    dragHandle.addEventListener('pointercancel', stopDragging);

    // ==========================================
    // MANTENER EL PANEL DENTRO DE LA PANTALLA
    // ==========================================

    function keepPanelInViewport() {
        if (!root.style.left || !root.style.top) return;

        const rect = root.getBoundingClientRect();

        const maxX = Math.max(0, window.innerWidth - rect.width);
        const maxY = Math.max(0, window.innerHeight - rect.height);

        const nextX = Math.max(0, Math.min(rect.left, maxX));
        const nextY = Math.max(0, Math.min(rect.top, maxY));

        root.style.left = `${nextX}px`;
        root.style.top = `${nextY}px`;
    }

    window.addEventListener('resize', keepPanelInViewport);

    updateStatus();
}


window.portfolioRoom3D = {
    scene,
    camera,
    renderer,

    // ==========================================
    // CONTROL DE LÁMPARA
    // ==========================================

   toggleLamp() {
    if (!lampInteraction) return false;

    lampInteraction.enabled = !lampInteraction.enabled;

    lampInteraction.targetIntensity =
        lampInteraction.enabled ? 1 : 0;

    return lampInteraction.enabled;
},

    // ==========================================
    // CONTROL DE PC
    // ==========================================

    togglePC() {
        if (!pcPowerSystem) return;

        pcPowerSystem.enabled = !pcPowerSystem.enabled;
        pcPowerSystem.targetIntensity =
            pcPowerSystem.enabled ? 1 : 0;

        return pcPowerSystem.enabled;
    },

    // ==========================================
    // CONTROL RGB
    // ==========================================
   
   
cycleRGB() {
    rgbMode = (rgbMode + 1) % rgbPalettes.length;

    const palette = rgbPalettes[rgbMode];
    const color = new THREE.Color(palette.color);

    // 1. Sincronizar componentes del PC.
    if (pcPowerSystem) {
        pcPowerSystem.fanRingMaterial.color.copy(color);

        if (pcPowerSystem.fanRingMaterial.emissive) {
            pcPowerSystem.fanRingMaterial.emissive.copy(color);
        }

        pcPowerSystem.pcLight.color.copy(color);

        if (pcPowerSystem.powerButtonMaterial.emissive) {
            pcPowerSystem.powerButtonMaterial.emissive.copy(color);
        }
    }

    // 2. Sincronizar materiales RGB registrados.
    rgbLights.forEach(material => {
        if (!material) return;

        if (material.color) {
            material.color.copy(color);
        }

        if (material.emissive) {
            material.emissive.copy(color);
        }
    });

    // 3. Sincronizar iluminación ambiental de la habitación.
    rgbAmbientLights.forEach(item => {
        if (!item) return;

        item.light.color.copy(color);

        if (item.material) {
            item.material.color.copy(color);

            if (item.material.emissive) {
                item.material.emissive.copy(color);
            }
        }
    });

    return palette.name;
},


    // ==========================================
    // CONTROL DE MONITORES
    // ==========================================

    
toggleMonitor(index) {
    const monitor = monitorSystems[index];

    if (!monitor) return;

    monitor.enabled = !monitor.enabled;

    monitor.screen.visible = monitor.enabled;
    monitor.darkScreen.visible = !monitor.enabled;

    return monitor.enabled;
},

    // ==========================================
    // ILUMINACIÓN DE LA HABITACIÓN
    // ==========================================

    toggleRoomLighting() {
        if (!roomLightingSystem) return;

        roomLightingSystem.enabled = !roomLightingSystem.enabled;

        roomLightingSystem.targetIntensity =
            roomLightingSystem.enabled ? 1 : 0;

        return roomLightingSystem.enabled;
    },

    // ==========================================
    // DESTRUCCIÓN Y LIMPIEZA
    // ==========================================

    destroy() {
        if (destroyed) return;

        destroyed = true;
        stopAnimation();

        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('click', onLampClick);
        window.removeEventListener('resize', onResize);

        document.removeEventListener(
            'visibilitychange',
            onVisibilityChange
        );

        canvas.style.cursor = '';

                     scene.traverse(object => {
            if (!object.isMesh) return;

            object.geometry.dispose();

            if (Array.isArray(object.material)) {
                object.material.forEach(material => {
                    if (material.map) material.map.dispose();
                    material.dispose();
                });
            } else {
                if (object.material.map) object.material.map.dispose();
                object.material.dispose();
            }
        });

        // Limpiar panel de controles.
        if (roomControlUI) {
            roomControlUI.remove();
            roomControlUI = null;
        }

        const controlStyles = document.getElementById(
            'room-control-ui-styles'
        );

        if (controlStyles) {
            controlStyles.remove();
        }

        renderer.dispose();
    }
};

createRoomControlUI();

})();
