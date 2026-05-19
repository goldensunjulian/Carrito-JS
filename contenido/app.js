let usuarios = [];
let editId = null;

const descripcion = document.getElementById('descripcion');
const modal = document.getElementById('modal');
const form = document.getElementById('form');
const cancelar = document.getElementById('cerrar');
const BtNuevo = document.getElementById('btnNuevo');
const nombre = document.getElementById('nombre');
const precio = document.getElementById('precio');
const lista = document.getElementById("lista");
const img=document.getElementById("img");

BtNuevo.addEventListener('click', function () {
    editId = null;
    form.reset();
    modal.classList.add('show');
});

cancelar.addEventListener('click', function () {
    modal.classList.remove('show');
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const data = {
        id: editId || Date.now(),
        img: img.value,
        nombre: nombre.value,
        descripcion: descripcion.value,
        precio: precio.value
    }
    usuarios.push(data);
    modal.classList.remove('show');
    console.log("usuarios", usuarios);
    console.log(data);
    render(usuarios)
});

function render(dataU) {
    lista.innerHTML = "";
    dataU.forEach(element => {
        lista.innerHTML += `
        <div class="producto">
            <h2> ${element.nombre}</h2>
            <img src="${element.img}" alt="Error">
            <p>${element.descripcion}</p>
            <h6>${element.precio}</h6>
            <button class="eliminar" data-id="${element.id}"> eliminar</button>
        </div>
        `
    });
}
lista.addEventListener("click", (e) => {
    const id = Number(e.target.dataset.id);
    if (e.target.classList.contains("eliminar")) {
        const eliminar = confirm("estas seguro?");
        if (eliminar) {
            usuarios = usuarios.filter(u => u.id !== id);
            render(usuarios)
        }
        else {
            alert("Cancelado XD")
        }
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (modal.classList.contains("show")) {

        }
        modal.classList.remove("show");
    }
})



