
import * as THREE from 'three';
import { MindARThree } from 'mind-ar/dist/mindar-image-three.prod.js';

const container = document.querySelector('#ar-container');
const startButton = document.querySelector('#start-button');
const stopButton = document.querySelector('#stop-button');
const status = document.querySelector('#status');

let mindarThree = null;

async function startAR() {
    try {
        status.textContent = 'Запуск камеры...';
        startButton.disabled = true;

        mindarThree = new MindARThree({
            container,
            imageTargetSrc:
                'https://cdn.jsdelivr.net/gh/hiukim/mind-ar-js@1.2.5/examples/image-tracking/assets/card-example/card.mind'
        });

        const { renderer, scene, camera } = mindarThree;

        // Создаём привязку к первому маркеру
        const anchor = mindarThree.addAnchor(0);

        // Создаём тестовый 3D-объект
        const geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);

        const material = new THREE.MeshNormalMaterial();

        const cube = new THREE.Mesh(geometry, material);

        anchor.group.add(cube);

        await mindarThree.start();

        renderer.setAnimationLoop(() => {
            cube.rotation.x += 0.01;
            cube.rotation.y += 0.01;

            renderer.render(scene, camera);
        });

        stopButton.disabled = false;
        status.textContent = 'Камера запущена. Наведите её на тестовый маркер.';

    } catch (error) {
        console.error(error);

        status.textContent = 'Не удалось запустить AR. Проверьте камеру и консоль.';
        startButton.disabled = false;
    }
}

function stopAR() {
    if (mindarThree) {
        mindarThree.renderer.setAnimationLoop(null);
        mindarThree.stop();
        mindarThree = null;
    }

    container.replaceChildren();

    startButton.disabled = false;
    stopButton.disabled = true;

    status.textContent = 'AR остановлен.';
}

startButton.addEventListener('click', startAR);
stopButton.addEventListener('click', stopAR);
