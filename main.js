import { createPlayer, movePlayer } from "./player.js";
import { createWorld } from "./world.js";
import { updateMarket, buyStock } from "./trading.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x222222);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Luz
const light = new THREE.PointLight(0xffffff, 1);
light.position.set(5,10,5);
scene.add(light);

// Jugador
const player = createPlayer(scene);
camera.position.set(0, 2, 5);

// Mundo
const computer = createWorld(scene);

// Controles
const keys = {};
document.addEventListener("keydown", e => keys[e.key.toLowerCase()] = true);
document.addEventListener("keyup", e => keys[e.key.toLowerCase()] = false);

// Dinero
let money = 100;

// Loop
function animate() {
  requestAnimationFrame(animate);

  movePlayer(player, keys);

  // Cámara sigue al jugador
  camera.position.x = player.position.x;
  camera.position.z = player.position.z + 5;

  // Interacción con computadora
  const dist = player.position.distanceTo(computer.position);

  if (dist < 2) {
    document.getElementById("interaction").style.display = "block";

    if (keys["a"]) {
      buyStock();
      money += Math.random() * 10 - 5;
    }
  } else {
    document.getElementById("interaction").style.display = "none";
  }

  document.getElementById("money").innerText = "$" + money.toFixed(2);

  updateMarket();

  renderer.render(scene, camera);
}

animate();