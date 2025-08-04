import { Component, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';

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
    camera.position.z = 20;
    camera.position.y = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(10, 20, 10);
    scene.add(directionalLight);

    // Load SR-71 Model
    const loader = new GLTFLoader();
    loader.load(
      'assets/models/sr71.glb',
      (gltf) => {
        console.log('Model loaded:', gltf);
        const model = gltf.scene;
        model.scale.set(10, 10, 10); // Bigger model
        model.rotation.y = Math.PI;  // Face camera
        model.position.set(-50, -2, 0); // Start off screen left

        scene.add(model);

        function animate() {
          requestAnimationFrame(animate);

          // Rotate slightly
          model.rotation.y += 0.002;

          // Move forward (to the right)
          model.position.x += 0.1;

          // Reset when off-screen to the right
          if (model.position.x > 50) {
            model.position.x = -50;
          }

          renderer.render(scene, camera);
        }

        animate();
      },
      (xhr) => {
        console.log(`Model loading: ${(xhr.loaded / xhr.total) * 100}%`);
      },
      (error) => {
        console.error('Error loading SR-71 model:', error);
      }
    );

    // Handle resize
    window.addEventListener('resize', () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    });
  }
}
