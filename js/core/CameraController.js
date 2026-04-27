import * as THREE from "three";
import { PointerLockControls } from "three/addons/controls/PointerLockControls.js";

export class CameraController {
  constructor(camera, domElement) {
    this.camera = camera;
    this.controls = new PointerLockControls(camera, domElement);

    this.moveForward = false;
    this.moveBackward = false;
    this.moveLeft = false;
    this.moveRight = false;
    this.moveUp = false;
    this.moveDown = false;

    this.speed = 0.12;
    this.direction = new THREE.Vector3();

    this.initEvents(domElement);
  }

  initEvents(domElement) {
    document.addEventListener("click", () => {
      this.controls.lock();
    });

    document.addEventListener("keydown", (e) => {
      if (e.code === "KeyW") this.moveForward = true;
      if (e.code === "KeyS") this.moveBackward = true;
      if (e.code === "KeyA") this.moveLeft = true;
      if (e.code === "KeyD") this.moveRight = true;
      if (e.code === "Space") this.moveUp = true;
      if (e.code === "ControlLeft") this.moveDown = true;
    });

    document.addEventListener("keyup", (e) => {
      if (e.code === "KeyW") this.moveForward = false;
      if (e.code === "KeyS") this.moveBackward = false;
      if (e.code === "KeyA") this.moveLeft = false;
      if (e.code === "KeyD") this.moveRight = false;
      if (e.code === "Space") this.moveUp = false;
      if (e.code === "ControlLeft") this.moveDown = false;
    });
  }

  update() {
    if (this.moveForward) {
      this.camera.getWorldDirection(this.direction);
      this.camera.position.addScaledVector(this.direction, this.speed);
    }

    if (this.moveBackward) {
      this.camera.getWorldDirection(this.direction);
      this.camera.position.addScaledVector(this.direction, -this.speed);
    }

    if (this.moveLeft) {
      this.camera.getWorldDirection(this.direction);
      this.direction.cross(this.camera.up).normalize();
      this.camera.position.addScaledVector(this.direction, -this.speed);
    }

    if (this.moveRight) {
      this.camera.getWorldDirection(this.direction);
      this.direction.cross(this.camera.up).normalize();
      this.camera.position.addScaledVector(this.direction, this.speed);
    }

    if (this.moveUp) {
      this.camera.position.y += this.speed;
    }

    if (this.moveDown) {
      this.camera.position.y -= this.speed;
    }
  }
}
