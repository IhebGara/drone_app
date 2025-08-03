import { Component, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import * as THREE from 'three';

@Component({
  selector: 'app-plane-background',
  template: `<div #bgContainer class="three-background"></div>`,
  styleUrls: ['./plane-background.component.scss']
})
export class PlaneBackgroundComponent implements AfterViewInit {
  @ViewChild('bgContainer', { static: true }) bgContainer!: ElementRef;

  ngAfterViewInit(): void {
    const container = this.bgContainer.nativeElement;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 15;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Create plane group
    const planeGroup = new THREE.Group();

    // --- Body (cylinder for rounder look) ---
    const bodyGeometry = new THREE.CylinderGeometry(0.4, 0.4, 4, 16);
    const bodyMaterial = new THREE.MeshPhongMaterial({ color: 0x0077ff, flatShading: true });
    const bodyMesh = new THREE.Mesh(bodyGeometry, bodyMaterial);
    bodyMesh.rotation.z = Math.PI / 2; // lay cylinder horizontally
    planeGroup.add(bodyMesh);

    // --- Wings (simple trapezoid shape) ---
    // Wing shape starts at x=0 (root at body), extends to x=3 (tip)
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.lineTo(3, 0.5);
    wingShape.lineTo(3, -0.5);
    wingShape.lineTo(0, 0);
    const wingGeometry = new THREE.ShapeGeometry(wingShape);
    const wingMaterial = new THREE.MeshPhongMaterial({ color: 0x0055aa, flatShading: true, side: THREE.DoubleSide });

    // Right wing - position root at body centerline (x=0)
    const rightWing = new THREE.Mesh(wingGeometry, wingMaterial);
    rightWing.position.set(0, 0, 0.75); // slightly above the body center (Z axis)
    rightWing.rotation.y = Math.PI / 2; // rotate wing to horizontal plane
    planeGroup.add(rightWing);

    // Left wing - mirror right wing on Z axis and flip on Y axis to point opposite side
    const leftWing = new THREE.Mesh(wingGeometry, wingMaterial);
    leftWing.position.set(0, 0, -0.75);
    leftWing.rotation.y = -Math.PI / 2; // flip wing to other side
    planeGroup.add(leftWing);

    // --- Tail ---
    const tailGeometry = new THREE.BoxGeometry(1, 0.3, 0.4);
    const tailMaterial = new THREE.MeshPhongMaterial({ color: 0x003366, flatShading: true });
    const tailMesh = new THREE.Mesh(tailGeometry, tailMaterial);
    tailMesh.position.set(-1.8, 0.4, 0);
    planeGroup.add(tailMesh);

    // --- Rocket / Jet exhaust ---
    const rocketGeometry = new THREE.ConeGeometry(0.3, 1, 16);
    const rocketMaterial = new THREE.MeshPhongMaterial({ color: 0xff3300, flatShading: true });
    const rocketMesh = new THREE.Mesh(rocketGeometry, rocketMaterial);
    rocketMesh.position.set(-2.5, 0, 0);
    rocketMesh.rotation.z = Math.PI; // point backward
    planeGroup.add(rocketMesh);

    // --- Fire cone with transparency for flame effect ---
    const fireGeometry = new THREE.ConeGeometry(0.2, 1, 16);
    const fireMaterial = new THREE.MeshBasicMaterial({
      color: 0xffa500,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const fireMesh = new THREE.Mesh(fireGeometry, fireMaterial);
    fireMesh.position.set(-3, 0, 0);
    fireMesh.rotation.z = Math.PI;
    planeGroup.add(fireMesh);

    scene.add(planeGroup);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 10, 7);
    scene.add(directionalLight);

    // Animate flame flicker and plane movement
    function animate() {
      requestAnimationFrame(animate);
      const time = Date.now() * 0.001;

      planeGroup.position.x = Math.sin(time) * 20;  // wider horizontal movement
      planeGroup.position.y = Math.sin(time * 1.5) * 5; // higher vertical bounce, slower
      planeGroup.rotation.y += 0.01;

      // Flame flicker: scale the fire cone up/down and pulse opacity
      const flicker = Math.sin(time * 20) * 0.3 + 1;
      fireMesh.scale.set(1, flicker, 1);
      fireMaterial.opacity = 0.5 + flicker * 0.5;

      renderer.render(scene, camera);
    }


    animate();

    // Handle resize
    window.addEventListener('resize', () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    });
  }
}
