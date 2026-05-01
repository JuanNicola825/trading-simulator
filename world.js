export function createWorld(scene) {

  // Piso madera
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(20,20),
    new THREE.MeshStandardMaterial({ color: 0x5a3e2b })
  );
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  // Pared ladrillo
  const wall = new THREE.Mesh(
    new THREE.BoxGeometry(20,5,0.5),
    new THREE.MeshStandardMaterial({ color: 0x8b0000 })
  );
  wall.position.z = -10;
  wall.position.y = 2.5;
  scene.add(wall);

  // Computadora (cubo)
  const computer = new THREE.Mesh(
    new THREE.BoxGeometry(1,1,1),
    new THREE.MeshStandardMaterial({ color: 0x2222ff })
  );
  computer.position.set(2,1,0);
  scene.add(computer);

  return computer;
}