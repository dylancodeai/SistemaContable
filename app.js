const formulario = document.getElementById("formulario");
const tablaMovimientos = document.getElementById("tablaMovimientos");

const totalIngresos = document.getElementById("totalIngresos");
const totalEgresos = document.getElementById("totalEgresos");
const balanceTotal = document.getElementById("balanceTotal");

const estadoIngresos = document.getElementById("estadoIngresos");
const estadoEgresos = document.getElementById("estadoEgresos");
const estadoResultado = document.getElementById("estadoResultado");

let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

formulario.addEventListener("submit", agregarMovimiento);

function agregarMovimiento(e){

    e.preventDefault();

    const tipo = document.getElementById("tipo").value;
    const descripcion = document.getElementById("descripcion").value;
    const categoria = document.getElementById("categoria").value;
    const monto = parseFloat(document.getElementById("monto").value);
    const fecha = document.getElementById("fecha").value;

    const movimiento = {
        id: Date.now(),
        tipo,
        descripcion,
        categoria,
        monto,
        fecha
    };

    movimientos.push(movimiento);

    guardarDatos();

    mostrarMovimientos();

    calcularTotales();

    formulario.reset();
}

function mostrarMovimientos(){

    tablaMovimientos.innerHTML = "";

    movimientos.forEach(movimiento => {

        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${movimiento.tipo}</td>
            <td>${movimiento.descripcion}</td>
            <td>${movimiento.categoria}</td>
            <td>Q ${movimiento.monto.toFixed(2)}</td>
            <td>${movimiento.fecha}</td>
            <td>
                <button class="eliminar" onclick="eliminarMovimiento(${movimiento.id})">
                    Eliminar
                </button>
            </td>
        `;

        tablaMovimientos.appendChild(fila);

    });

}

function calcularTotales(){

    let ingresos = 0;
    let egresos = 0;

    movimientos.forEach(movimiento => {

        if(movimiento.tipo === "ingreso"){
            ingresos += movimiento.monto;
        }else{
            egresos += movimiento.monto;
        }

    });

    let balance = ingresos - egresos;

    totalIngresos.textContent = `Q ${ingresos.toFixed(2)}`;
    totalEgresos.textContent = `Q ${egresos.toFixed(2)}`;
    balanceTotal.textContent = `Q ${balance.toFixed(2)}`;

    estadoIngresos.textContent = `Q ${ingresos.toFixed(2)}`;
    estadoEgresos.textContent = `Q ${egresos.toFixed(2)}`;
    estadoResultado.textContent = `Q ${balance.toFixed(2)}`;

    actualizarGrafica(ingresos, egresos);
}

function eliminarMovimiento(id){

    movimientos = movimientos.filter(movimiento => movimiento.id !== id);

    guardarDatos();

    mostrarMovimientos();

    calcularTotales();
}

function guardarDatos(){

    localStorage.setItem("movimientos", JSON.stringify(movimientos));

}

let grafica;

function actualizarGrafica(ingresos, egresos){

    const ctx = document.getElementById("graficaFinanzas");

    if(grafica){
        grafica.destroy();
    }

    grafica = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Ingresos', 'Egresos'],
            datasets: [{
                label: 'Resumen Financiero',
                data: [ingresos, egresos],
                backgroundColor: [
                    '#28a745',
                    '#dc3545'
                ]
            }]
        }
    });

}

mostrarMovimientos();
calcularTotales();