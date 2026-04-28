import * as THREE from "three";

export class MuseumGenerator {
  constructor(scene) {
    this.scene = scene;
  }

  createMuseum() {
    this.createWalls();

    this.createCorridor(-35, 0, 12, 12, "horizontal");
    this.createCorridor(35, 0, 12, 12, "horizontal");
    this.createCorridor(0, -35, 12, 12, "vertical");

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

  createCorridorFloor(x, z, width, depth) {
    const corridor = new THREE.Mesh(
      new THREE.PlaneGeometry(width, depth),
      new THREE.MeshStandardMaterial({ color: 0xb8afa2 }),
    );

    corridor.rotation.x = -Math.PI / 2;
    corridor.position.set(x, 0.02, z);
    this.scene.add(corridor);
  }

  createWalls() {
    // ===== LANTAI PER RUANGAN =====
    this.createRoomFloor(0, 0, 60, 60); // Hall utama
    this.createRoomFloor(-55, 0, 30, 30); // Sayap kiri
    this.createRoomFloor(55, 0, 30, 30); // Sayap kanan
    this.createRoomFloor(0, -55, 30, 30); // Galeri belakang

    // ===== HALL UTAMA =====

    // tembok belakang hall, diberi bukaan tengah ke galeri belakang
    this.createWall(-18, 4, -30, 24, 8, 1);
    this.createWall(18, 4, -30, 24, 8, 1);

    // tembok kiri hall, diberi bukaan tengah ke sayap kiri
    this.createWall(-30, 4, -18, 1, 8, 24);
    this.createWall(-30, 4, 18, 1, 8, 24);

    // tembok kanan hall, diberi bukaan tengah ke sayap kanan
    this.createWall(30, 4, -18, 1, 8, 24);
    this.createWall(30, 4, 18, 1, 8, 24);

    // tembok depan hall
    this.createWall(0, 4, 30, 60, 8, 1);

    // ===== SAYAP KIRI =====
    this.createWall(-55, 4, -15, 30, 8, 1);
    this.createWall(-55, 4, 15, 30, 8, 1);
    this.createWall(-70, 4, 0, 1, 8, 30);

    // dinding kanan sayap kiri, bukaan ke hall
    this.createWall(-40, 4, -10, 1, 8, 10);
    this.createWall(-40, 4, 10, 1, 8, 10);

    // ===== SAYAP KANAN =====
    this.createWall(55, 4, -15, 30, 8, 1);
    this.createWall(55, 4, 15, 30, 8, 1);
    this.createWall(70, 4, 0, 1, 8, 30);

    // dinding kiri sayap kanan, bukaan ke hall
    this.createWall(40, 4, -10, 1, 8, 10);
    this.createWall(40, 4, 10, 1, 8, 10);

    this.createWall(-15, 4, -55, 1, 8, 30);
    this.createWall(15, 4, -55, 1, 8, 30);
    this.createWall(0, 4, -70, 30, 8, 1);

    // dinding depan galeri, bukaan ke hall
    this.createWall(-10, 4, -40, 10, 8, 1);
    this.createWall(10, 4, -40, 10, 8, 1);
  }

  createCorridor(x, z, w, d) {
    const corridor = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),

      new THREE.MeshStandardMaterial({
        color: 0xbfb7aa,
      }),
    );

    corridor.rotation.x = -Math.PI / 2;

    corridor.position.set(x, 0.01, z);

    this.scene.add(corridor);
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

  createRoomFloor(centerX, centerZ, width, depth, color = 0xcfc6b8) {
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(width, depth),
      new THREE.MeshStandardMaterial({ color }),
    );

    floor.rotation.x = -Math.PI / 2;
    floor.position.set(centerX, 0, centerZ);
    this.scene.add(floor);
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

  createArtifact(x, z, color, title, description) {
    const artifact = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.8, 0.25, 100, 16),
      new THREE.MeshStandardMaterial({
        color,
        roughness: 0.35,
        metalness: 0.25,
      }),
    );

    artifact.position.set(x, 2.6, z);

    artifact.userData = {
      interactive: true,
      title,
      description,
    };

    this.scene.add(artifact);

    this.createArtifactLight(x, z, color);
  }

  createArtifacts() {
    this.createArtifact(
      -8,
      -8,
      0xcc4444,
      "Artefak Merah",
      "Artefak procedural berbentuk Torus Knot dengan material merah dan pencahayaan lokal.",
    );

    this.createArtifact(
      8,
      -8,
      0x44aa66,
      "Artefak Hijau",
      "Artefak procedural dengan warna hijau yang digunakan sebagai objek pameran interaktif.",
    );

    this.createArtifact(
      -8,
      8,
      0x3366cc,
      "Artefak Biru",
      "Objek pameran berbasis geometri procedural yang dapat diamati menggunakan sistem freecam.",
    );

    this.createArtifact(
      8,
      8,
      0xddaa33,
      "Artefak Emas",
      "Artefak visual dengan material semi-metalik untuk menampilkan efek pencahayaan WebGL.",
    );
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
    // kiri area dinding belakang hall
    this.createPainting(-22, -29.4);
    this.createPainting(-14, -29.4);

    // kanan area dinding belakang hall
    this.createPainting(14, -29.4);
    this.createPainting(22, -29.4);

    // galeri belakang
    this.createPainting(-8, -69.4);
    this.createPainting(0, -69.4);
    this.createPainting(8, -69.4);
  }

  createArtifactLight(x, z, color = 0xffffff) {
    const light = new THREE.PointLight(color, 1.5, 10);
    light.position.set(x, 5, z);
    this.scene.add(light);

    const lamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 16, 16),
      new THREE.MeshStandardMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: 1,
      }),
    );

    lamp.position.set(x, 5, z);
    this.scene.add(lamp);
  }
  createRoom(centerX, centerZ, width, depth) {
    const wallColor = 0xf3eee4;

    const y = 4;
    const h = 8;
    const t = 1;

    // belakang
    this.createWall(centerX, y, centerZ - depth / 2, width, h, t);

    // depan
    this.createWall(centerX, y, centerZ + depth / 2, width, h, t);

    // kiri
    this.createWall(centerX - width / 2, y, centerZ, t, h, depth);

    // kanan
    this.createWall(centerX + width / 2, y, centerZ, t, h, depth);
  }

  createCorridor(x, z, width, depth, direction = "horizontal") {
    this.createCorridorFloor(x, z, width, depth);

    const wallHeight = 8;
    const wallY = 4;
    const wallThickness = 1;

    if (direction === "horizontal") {
      this.createWall(
        x,
        wallY,
        z - depth / 2,
        width,
        wallHeight,
        wallThickness,
      );
      this.createWall(
        x,
        wallY,
        z + depth / 2,
        width,
        wallHeight,
        wallThickness,
      );
    }

    if (direction === "vertical") {
      this.createWall(
        x - width / 2,
        wallY,
        z,
        wallThickness,
        wallHeight,
        depth,
      );
      this.createWall(
        x + width / 2,
        wallY,
        z,
        wallThickness,
        wallHeight,
        depth,
      );
    }
  }
}
