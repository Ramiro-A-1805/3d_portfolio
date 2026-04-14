import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// ---- Escena y Configuración Base ----
const canvas = document.querySelector('#bg-canvas');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x050505, 0.02); // Niebla para difuminar bordes

const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
};

const camera = new THREE.PerspectiveCamera(45, sizes.width / sizes.height, 0.1, 100);
camera.position.x = 2; // Offset para que la figura no tape el texto
camera.position.y = 0;
camera.position.z = 6;
scene.add(camera);

// ---- Luces Dramáticas ----
const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
scene.add(ambientLight);

// Luz principal cyan (accent color)
const pointLight1 = new THREE.PointLight(0x00ffcc, 50, 20);
pointLight1.position.set(2, 3, 4);
scene.add(pointLight1);

// Luz de relleno magenta para contraste
const pointLight2 = new THREE.PointLight(0xff0055, 40, 20);
pointLight2.position.set(-3, -2, -2);
scene.add(pointLight2);

// Luz trasera sutil para resaltar bordes
const pointLight3 = new THREE.PointLight(0x4444ff, 30, 20);
pointLight3.position.set(0, 4, -4);
scene.add(pointLight3);

// ---- Power Ranger Rojo Programático Angular (Low-Poly PS1 Style) ----
const powerRanger = new THREE.Group();

// Activamos flatShading para que la luz golpee las caras de forma cortante, quitando lo "redondo"
const redMat = new THREE.MeshStandardMaterial({ color: 0xcc0000, metalness: 0.2, roughness: 0.6, flatShading: true });
const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.1, roughness: 0.8, flatShading: true });
const blackMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.5, roughness: 0.2, flatShading: true });
const goldMat = new THREE.MeshStandardMaterial({ color: 0xffcc00, metalness: 0.8, roughness: 0.3, flatShading: true });
const silverMat = new THREE.MeshStandardMaterial({ color: 0xaaaaaa, metalness: 0.8, roughness: 0.2, flatShading: true });

// Cabeza
const headGroup = new THREE.Group();
headGroup.position.y = 1.6;
// Casco angular (Cilindro octagonal)
const helmet = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.25, 0.6, 8), redMat);
helmet.scale.set(1, 1.1, 1.15); // Mas alto y profundo, menos esfera
headGroup.add(helmet);

// Visor más recto y cortante
const visorBase = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.15, 0.35), blackMat);
visorBase.position.set(0, 0.05, 0.18);
const visorDrop = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.2, 0.1), blackMat);
visorDrop.position.set(0, -0.08, 0.33);
headGroup.add(visorBase, visorDrop);

// Pieza de la boca más cuadrada
const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.12, 0.1), silverMat);
mouth.position.set(0, -0.22, 0.34);
headGroup.add(mouth);

const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.2, 8), whiteMat);
neck.position.set(0, -0.35, 0);
headGroup.add(neck);
powerRanger.add(headGroup);

// Cuerpo (V-Shape Heroico, Angular)
const bodyGroup = new THREE.Group();
bodyGroup.position.y = 0.5;
// De 32 segmentos a 8, hombros mas anchos (0.45) cintura estrecha (0.28)
const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.28, 1.3, 8), redMat);
torso.scale.set(1, 1, 0.6); // Pecho ancho, aplanado de frente
bodyGroup.add(torso);

// Pecho: Patrón de diamantes (Cajas rotadas planas, menos infladas)
const chestDiamond = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, 0.1), whiteMat);
chestDiamond.rotation.z = Math.PI / 4;
chestDiamond.position.set(0, 0.25, 0.26);
chestDiamond.scale.set(1, 1.3, 1);
bodyGroup.add(chestDiamond);

const chestDiamondL = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.25, 0.1), whiteMat);
chestDiamondL.rotation.z = Math.PI / 4;
chestDiamondL.position.set(-0.35, 0.45, 0.15);
bodyGroup.add(chestDiamondL);

const chestDiamondR = chestDiamondL.clone();
chestDiamondR.position.set(0.35, 0.45, 0.15);
bodyGroup.add(chestDiamondR);

const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.15, 8), whiteMat);
belt.position.y = -0.6;
belt.scale.set(1, 1, 0.65);
bodyGroup.add(belt);

// Hebilla y morpher (cajas angulares)
const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.18, 0.1), goldMat);
buckle.position.set(0, -0.6, 0.22);
const morpher = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.12), silverMat);
morpher.position.set(0, -0.6, 0.25);
morpher.rotation.z = Math.PI / 4; // Morpher en forma de rombo/diamante
bodyGroup.add(buckle, morpher);
powerRanger.add(bodyGroup);

// Brazos apoyados en la cintura (Formas hexagonales 6 segmentos)
const armL = new THREE.Group();
armL.position.set(-0.45, 1.0, 0); // Hombros más clavados
armL.rotation.z = 0.55;   
const bicepL = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.6, 6), redMat);
bicepL.position.y = -0.3;

const forearmGroupL = new THREE.Group();
forearmGroupL.position.set(0, -0.6, 0); 
forearmGroupL.rotation.z = -1.5; 
forearmGroupL.rotation.x = -0.2; 

const forearmL = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.6, 6), whiteMat);
forearmL.position.y = -0.3;
const gloveDiamondL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.1), redMat);
gloveDiamondL.rotation.z = Math.PI / 4;
gloveDiamondL.scale.set(1, 1.5, 1);
gloveDiamondL.position.set(0, -0.15, 0.13);
forearmGroupL.add(forearmL, gloveDiamondL);

armL.add(bicepL, forearmGroupL);
powerRanger.add(armL);

const armR = new THREE.Group();
armR.position.set(0.45, 1.0, 0);
armR.rotation.z = -0.55; 
const bicepR = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.6, 6), redMat);
bicepR.position.y = -0.3;

const forearmGroupR = new THREE.Group();
forearmGroupR.position.set(0, -0.6, 0);
forearmGroupR.rotation.z = 1.5; 
forearmGroupR.rotation.x = -0.2;

const forearmR = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.6, 6), whiteMat);
forearmR.position.y = -0.3;
const gloveDiamondR = gloveDiamondL.clone();
forearmGroupR.add(forearmR, gloveDiamondR);

armR.add(bicepR, forearmGroupR);
powerRanger.add(armR);

// Piernas hex/octogonales (Músculo definido)
const legL = new THREE.Group();
legL.position.set(-0.22, -0.2, 0);
legL.rotation.z = -0.25; 
const thighL = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.7, 6), redMat);
thighL.position.y = -0.35;
const bootL = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.7, 8), whiteMat);
bootL.position.y = -1.05;
const bootDiamondL = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.15, 0.1), redMat);
bootDiamondL.rotation.z = Math.PI / 4;
bootDiamondL.scale.set(1, 1.5, 1);
bootDiamondL.position.set(0, -0.75, 0.15);
legL.add(thighL, bootL, bootDiamondL);
powerRanger.add(legL);

const legR = new THREE.Group();
legR.position.set(0.22, -0.2, 0);
legR.rotation.z = 0.25;
const thighR = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.7, 6), redMat);
thighR.position.y = -0.35;
const bootR = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.7, 8), whiteMat);
bootR.position.y = -1.05;
const bootDiamondR = bootDiamondL.clone();
legR.add(thighR, bootR, bootDiamondR);
powerRanger.add(legR);

powerRanger.position.set(2.5, 0.4, 0); 
powerRanger.scale.set(0.9, 0.9, 0.9);
scene.add(powerRanger);

// ---- Partículas Flotantes (Polvo Espacial - Verde) ----
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 400;
const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 20;
}
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.03,
    color: 0x00ff00,
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// ---- Renderizador ----
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// ---- Controles ----
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.enableZoom = false; // Importante para que el usuario pueda hacer scroll en la web
controls.minPolarAngle = Math.PI / 2.5;
controls.maxPolarAngle = Math.PI / 1.5;

// ---- Interacción con Mouse (Parallax) ----
const mouse = { x: 0, y: 0 };
window.addEventListener('mousemove', (event) => {
    mouse.x = (event.clientX / sizes.width) - 0.5;
    mouse.y = (event.clientY / sizes.height) - 0.5;
});

// ---- Scroll ----
let scrollY = window.scrollY;
window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
});

// ---- Resize ----
window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;

    // Responsive offset
    if (sizes.width < 768) {
        powerRanger.position.x = 0;
        camera.position.x = 0;
    } else {
        powerRanger.position.x = 2.5;
        camera.position.x = 2;
    }

    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// Initial responsive setup
if (window.innerWidth < 768) {
    powerRanger.position.x = 0;
    camera.position.x = 0;
}

// ---- Loop de Animación ----
const clock = new THREE.Clock();

const tick = () => {
    const elapsedTime = clock.getElapsedTime();

    // 1. Animar al Power Ranger
    powerRanger.rotation.y = 0.5 * elapsedTime; // Girando
    powerRanger.position.y = Math.sin(elapsedTime * 2) * 0.1; // Pequeño rebote

    // 2. Animar partículas
    particlesMesh.rotation.y = -0.05 * elapsedTime;
    particlesMesh.position.y = -scrollY * 0.003;

    // 3. Parallax
    const parallaxX = mouse.x * 2;
    const parallaxY = -mouse.y * 2;

    const baseCamX = window.innerWidth < 768 ? 0 : 2;
    camera.position.x += ((parallaxX + baseCamX) - camera.position.x) * 0.05;
    camera.position.y += (parallaxY - camera.position.y) * 0.05;

    // 4. Luces dinámicas
    pointLight1.position.x = 2 + Math.cos(elapsedTime) * 1.5;
    pointLight1.position.z = 4 + Math.sin(elapsedTime) * 1.5;

    controls.update();
    renderer.render(scene, camera);
    window.requestAnimationFrame(tick);
};

tick();
