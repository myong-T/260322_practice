import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

/* =========================
   1. Three.js 영역 (왼쪽)
========================= */
const left = document.getElementById('left');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x222222);

const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
left.appendChild(renderer.domElement);

/* =========================
   직육면체 (교과서 느낌)
========================= */
const geometry = new THREE.BoxGeometry(2, 1, 1);

const material = new THREE.MeshBasicMaterial({
  color: 0x00ff00,
  transparent: true,
  opacity: 0.5
});

const box = new THREE.Mesh(geometry, material);
scene.add(box);

// 외곽선
const edges = new THREE.EdgesGeometry(geometry);
const line = new THREE.LineSegments(
  edges,
  new THREE.LineBasicMaterial({ color: 0x000000 })
);
box.add(line);

/* =========================
   드래그 회전
========================= */
let isDragging = false;
let prev = { x: 0, y: 0 };

renderer.domElement.addEventListener('mousedown', (e) => {
  isDragging = true;
  prev.x = e.clientX;
  prev.y = e.clientY;
});

renderer.domElement.addEventListener('mousemove', (e) => {
  if (!isDragging) return;

  const dx = e.clientX - prev.x;
  const dy = e.clientY - prev.y;

  box.rotation.y += dx * 0.01;
  box.rotation.x += dy * 0.01;

  prev.x = e.clientX;
  prev.y = e.clientY;
});

renderer.domElement.addEventListener('mouseup', () => isDragging = false);
renderer.domElement.addEventListener('mouseleave', () => isDragging = false);

/* =========================
   렌더
========================= */
function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();

/* =========================
   2. Canvas (오른쪽)
========================= */
const canvas = document.getElementById('right');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
}

/* =========================
   모눈종이
========================= */
function drawGrid() {
  const gridSize = 20;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#ddd';
  ctx.lineWidth = 1;

  for (let x = 0; x < canvas.width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  for (let y = 0; y < canvas.height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
}

/* =========================
   그리기 기능
========================= */
let drawing = false;

canvas.addEventListener('mousedown', (e) => {
  drawing = true;
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
});

canvas.addEventListener('mousemove', (e) => {
  if (!drawing) return;

  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.strokeStyle = 'black';
  ctx.lineWidth = 2;
  ctx.stroke();
});

canvas.addEventListener('mouseup', () => drawing = false);
canvas.addEventListener('mouseleave', () => drawing = false);

/* =========================
   🔥 핵심: 리사이즈 처리
========================= */
function resizeAll() {
  // Three.js
  const width = left.clientWidth;
  const height = left.clientHeight;

  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  // Canvas
  resizeCanvas();
  drawGrid();
}

// 최초 실행
resizeAll();

// 창 크기 변경 대응
window.addEventListener('resize', resizeAll);