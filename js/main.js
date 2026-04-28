import * as THREE from "three";
import { CameraController } from "./core/CameraController.js";
import { MuseumGenerator } from "./procedural/MuseumGenerator.js";
import { InteractionManager } from "./core/InteractionManager.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);

camera.position.set(0, 3, 18);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 0.6);
dirLight.position.set(10, 20, 10);
scene.add(dirLight);

// Engine modules
const cameraController = new CameraController(camera, document.body);

const museumGenerator = new MuseumGenerator(scene);
museumGenerator.createMuseum();

const interactionManager = new InteractionManager(camera, scene);

function animate() {
  requestAnimationFrame(animate);

  cameraController.update();
  interactionManager.update();

  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});
