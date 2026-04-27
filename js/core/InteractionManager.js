import * as THREE from "three";

export class InteractionManager {
  constructor(camera, scene) {
    this.camera = camera;
    this.scene = scene;
    this.maxDistance = 5;

    this.raycaster = new THREE.Raycaster();

    this.currentObject = null;

    this.prompt = document.getElementById("interactionPrompt");

    this.panel = document.getElementById("artifactPanel");

    this.title = document.getElementById("artifactTitle");

    this.desc = document.getElementById("artifactDescription");

    document.addEventListener("keydown", (e) => {
      if (
        e.key.toLowerCase() === "e" &&
        this.currentObject &&
        this.panel.style.display !== "block"
      ) {
        this.openPanel();
      }

      if (e.key.toLowerCase() === "q") {
        this.closePanel();
      }
    });

    document.getElementById("closePanel").addEventListener("click", () => {
      this.closePanel();
    });
  }

  update() {
    this.raycaster.setFromCamera(new THREE.Vector2(0, 0), this.camera);

    const intersects = this.raycaster.intersectObjects(
      this.scene.children,
      true,
    );

    const interactiveHit = intersects.find(
      (hit) =>
        hit.object.userData.interactive === true &&
        hit.distance <= this.maxDistance,
    );

    if (interactiveHit) {
      this.currentObject = interactiveHit.object;
      this.prompt.style.display = "block";
    } else {
      this.currentObject = null;
      this.prompt.style.display = "none";
    }
  }
  openPanel() {
    const data = this.currentObject.userData;

    this.title.textContent = data.title;

    this.desc.textContent = data.description;

    this.panel.style.display = "block";
  }
  closePanel() {
    this.panel.style.display = "none";
  }
}
