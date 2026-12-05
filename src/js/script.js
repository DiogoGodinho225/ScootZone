//Scripts iterativos do site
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


const labelCor = document.getElementsByClassName('cor-atual')[0];
const btns = document.querySelectorAll('.color-options button');

if (labelCor && btns) {
    btns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            const botaoAtual = e.currentTarget;
            if (labelCor) {
                labelCor.textContent = botaoAtual.value;
            }
            btns.forEach((b) => b.classList.remove("active"));
            botaoAtual.classList.add("active");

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
