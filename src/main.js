
import './style.css';

const container = document.querySelector('#ar-container');
const startButton = document.querySelector('#start-button');
const stopButton = document.querySelector('#stop-button');
const status = document.querySelector('#status');

let mindarThree = null;

async function startAR() {
    startButton.disabled = true;
    status.textContent = 'Загружаем AR-библиотеки...';

    try {
        // Загружаем библиотеки только после нажатия кнопки
        const THREE = await import('three');
        const mindarModule = await import(
            'mind-ar/dist/mindar-image-three.prod.js'
        );

        const MindARThree = mindarModule.MindARThree;

        status.textContent = 'Запрашиваем доступ к камере...';

        mindarThree = new MindARThree({
            container: container,
            imageTargetSrc:
                'https://cdn.jsdelivr.net/gh/hiukim/mind-ar-js@1.2.5/examples/image-tracking/assets/card-example/card.mind'
        });

        const { renderer, scene, camera } = mindarThree;

        const anchor = mindarThree.addAnchor(0);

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
        status.textContent =
            'Камера запущена! Наведите её на демонстрационный маркер.';

    } catch (error) {
        console.error('Ошибка AR:', error);

        status.textContent =
            'Ошибка: ' + (error.message || 'не удалось запустить AR');

        if (mindarThree) {
            try {
                mindarThree.stop();
            } catch (e) {
                console.error(e);
            }

            mindarThree = null;
        }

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

console.log('AR Chemistry: JavaScript загружен');
