import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

let cena = new THREE.Scene();

cena.background = new THREE.Color('#E6E9E1');

const largura = 840;
const altura = 340;

let camara = new THREE.PerspectiveCamera(30, largura / altura, 0.1, 100);

camara.position.set(1.9, 1.05, 2.55);

let menuCanvas = document.getElementById("canvas-container")

if (menuCanvas) {
    let renderer = new THREE.WebGLRenderer({ canvas: menuCanvas });

    let controlos = new OrbitControls(camara, renderer.domElement);
    controlos.target.set(0, 0.45, 0);
    controlos.enableRotate = true;
    controlos.enablePan = false;
    controlos.enableZoom = true;
    controlos.update();

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(largura, altura);

    camara.aspect = largura / altura;
    camara.updateProjectionMatrix();

    const luzPonto = new THREE.PointLight("white");
    luzPonto.position.set(5, 3, 5);
    luzPonto.intensity = 30;
    luzPonto.decay = 1.5;
    cena.add(luzPonto);

    const luzHemisferica = new THREE.HemisphereLight(0xffffff, 0xcbd2d9, 1.4);
    cena.add(luzHemisferica);

    const luzPreenchimento = new THREE.DirectionalLight(0xffffff, 1.2);
    luzPreenchimento.position.set(-4, 2, -4);
    cena.add(luzPreenchimento);


    let misturador = new THREE.AnimationMixer(cena);

    let carregador = new GLTFLoader();

    let modeloTrotinete = null;

    carregador.load('src/blender/Trotinete.gltf', function (gltf) {
        modeloTrotinete = gltf.scene;
        cena.add(modeloTrotinete);
        console.log(gltf.animations);

        modeloTrotinete.traverse((child) => {
            if (child.isMesh) {
                console.log("Peça:", child.name, "| Material:", child.material.name);
            }
        });
    });

    //Scripts iterativos do site
    const btnsCameras = document.querySelectorAll('.camera');

    if (btnsCameras) {
        btnsCameras.forEach((btn) => {
            btn.addEventListener("click", (e) => {
                const botaoAtual = e.currentTarget;

                if (botaoAtual.value == "perspetiva") {
                    camara.position.set(1.9, 1.05, 2.55);
                }

                if (botaoAtual.value == "frente") {
                    camara.position.set(3.5, 0.65, 0);
                }

                if (botaoAtual.value == "lateral") {
                    camara.position.set(0, 0.65, 3.2);
                }

                if (botaoAtual.value == "topo") {
                    camara.position.set(0, 3, 0.01);
                }
            })
        })
    }

    const coresHex = {
        "Preto": "#1e1e1e",
        "Azul": "#6887cc",
        "Vermelho": "#ee5a5a",
        "Branco": "#f8fafc"
    };

    function mudarCorTrotinete(nomeCor) {
        if (!modeloTrotinete || !coresHex[nomeCor]) return;

        modeloTrotinete.traverse((child) => {
            if (child.isMesh && child.material) {
                if (child.material.name === "01 | Grafite metalizado.002") {
                    child.material.color.set(coresHex[nomeCor]);
                }
            }
        });
    }

    const labelCor = document.getElementsByClassName('cor-atual')[0];
    const btnsCor = document.querySelectorAll('.color-options button');

    if (labelCor && btnsCor) {
        btnsCor.forEach((btn) => {
            btn.addEventListener("click", (e) => {
                const botaoAtual = e.currentTarget;
                if (labelCor) {
                    labelCor.textContent = botaoAtual.value;
                }
                btnsCor.forEach((b) => b.classList.remove("active"));
                botaoAtual.classList.add("active");

                mudarCorTrotinete(botaoAtual.value);
            });
        });
    }

    const btnsEstados = document.querySelectorAll('.action-buttons button');

    if (btnsEstados) {
        btnsEstados.forEach((btn) => {
            btn.addEventListener("click", (e) => {
                const botaoAtual = e.currentTarget;
                btnsEstados.forEach((b) => b.classList.remove("active"));
                botaoAtual.classList.add("active");
            });
        });
    }


    let delta = 0;
    //let clock = new THREE.Timer();
    let latencia_minimo = 1 / 60;

    function animar() {
        requestAnimationFrame(animar);
        //clock.update();
        //delta += clock.getDelta();

        //if (delta < latencia_minimo) {
        //  return
        //}

        //if(misturador != null){
        //  misturadoFr.update(delta);
        //}

        controlos.update();
        renderer.render(cena, camara);

        misturador.update(Math.floor(delta / latencia_minimo) * latencia_minimo)
        renderer.render(cena, camara)
        delta = delta % latencia_minimo
    }

    animar();

}



const btnExplorar = document.querySelector('.hero-content button');

if (btnExplorar) {
    btnExplorar.addEventListener('click', () => {
        window.location.href = "#product-grid";
    })
}


const productCard = document.getElementsByClassName('product-card')[0];

if (productCard) {
    productCard.addEventListener('click', () => {
        window.location.href = "/produto.html";
    })
}







