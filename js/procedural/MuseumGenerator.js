import * as THREE from "three";

export class MuseumGenerator {
  constructor(scene) {
    this.scene = scene;
  }

  createMuseum() {
    this.createFloor();
    this.createWalls();
    this.createPillars();
    this.createDisplayTables();
    this.createArtifacts();
    this.createPaintings();
  }

  createFloor() {
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 80),
      new THREE.MeshStandardMaterial({ color: 0xcfc6b8 }),
    );

    floor.rotation.x = -Math.PI / 2;
    this.scene.add(floor);

    const gridHelper = new THREE.GridHelper(80, 80);
    this.scene.add(gridHelper);
  }

  createWall(x, y, z, w, h, d) {
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color: 0xf3eee4 }),
    );

    wall.position.set(x, y, z);
    this.scene.add(wall);
  }

  createWalls() {
    this.createWall(0, 4, -30, 60, 8, 1);
    this.createWall(-30, 4, 0, 1, 8, 60);
    this.createWall(30, 4, 0, 1, 8, 60);
  }

  createPillar(x, z) {
    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.8, 0.8, 8, 24),
      new THREE.MeshStandardMaterial({ color: 0xffffff }),
    );

    pillar.position.set(x, 4, z);
    this.scene.add(pillar);
  }

  createPillars() {
    for (let z = -20; z <= 20; z += 15) {
      this.createPillar(-15, z);
      this.createPillar(15, z);
    }
  }

  createDisplayTable(x, z) {
    const top = new THREE.Mesh(
      new THREE.BoxGeometry(4, 0.3, 2),
      new THREE.MeshStandardMaterial({ color: 0x5d4037 }),
    );

    top.position.set(x, 1.8, z);
    this.scene.add(top);

    const legGeo = new THREE.CylinderGeometry(0.1, 0.1, 1.5);
    const legMat = new THREE.MeshStandardMaterial({ color: 0x333333 });

    for (const dx of [-1.6, 1.6]) {
      for (const dz of [-0.7, 0.7]) {
        const leg = new THREE.Mesh(legGeo, legMat);
        leg.position.set(x + dx, 0.9, z + dz);
        this.scene.add(leg);
      }
    }
  }

  createDisplayTables() {
    this.createDisplayTable(-8, -8);
    this.createDisplayTable(8, -8);
    this.createDisplayTable(-8, 8);
    this.createDisplayTable(8, 8);
  }

  createArtifact(x, z, color, title) {
    const artifact = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.5, 0.18, 100, 16),

      new THREE.MeshStandardMaterial({
        color,
      }),
    );

    artifact.position.set(x, 2.6, z);

    artifact.userData = {
      interactive: true,
      title: title,
      description: "Artefak procedural dalam museum virtual.",
    };

    this.scene.add(artifact);
  }

  createArtifacts() {
    this.createArtifact(-8, -8, 0xcc4444, "Artefak Merah");

    this.createArtifact(8, -8, 0x44aa66, "Artefak Hijau");

    this.createArtifact(-8, 8, 0x3366cc, "Artefak Biru");

    this.createArtifact(8, 8, 0xddaa33, "Artefak Emas");
  }

  createPainting(x, z) {
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(3, 2, 0.2),
      new THREE.MeshStandardMaterial({ color: 0x8d5524 }),
    );

    frame.position.set(x, 4, z);
    this.scene.add(frame);
  }

  createPaintings() {
    this.createPainting(-20, -29.4);
    this.createPainting(-10, -29.4);
    this.createPainting(0, -29.4);
    this.createPainting(10, -29.4);
    this.createPainting(20, -29.4);
  }
}
