const BASE_URL = "http://127.0.0.1:5000";

function visualizar(data) {
    let filas = '';
    data.forEach(item => {
        filas += `
            <tr data-id="${item.id_baul}">
                <td>${item.id_baul}</td>
                <td>${item.plataforma}</td>
                <td>${item.usuario}</td>
                <td>${item.clave}</td>
                <td class="text-center">
                    <button type='button' class="btn btn-info"
                        onclick="location.href = 'edit.html?variable=${item.id_baul}'">
                        <img src='Imagenes/eedit.png' height='30' width='30' alt="Editar"/>
                    </button>
                </td>
                <td class="text-center">
                    <button type='button' class="btn btn-warning"
                        onclick="eliminar(${item.id_baul})">
                        <img src='Imagenes/borrar.png' height='30' width='30' alt="Eliminar"/>
                    </button>
                </td>
            </tr>
        `;
    });
    const baulList = document.getElementById('baul-list');
    if (baulList) baulList.innerHTML = filas;
}

function consulta_general() {
    fetch(`${BASE_URL}/`)
        .then(response => response.json())
        .then(data => {
            console.log(data); 
            if (Array.isArray(data)) {
                visualizar(data);
            } else if (data.baul && Array.isArray(data.baul)) {
                visualizar(data.baul);
            } else {
                console.error('Formato de datos inesperado:', data);
            }
        })
        .catch(error => console.error('Error:', error));
}

window.onload = consulta_general;

function eliminar(id) {
    fetch(`${BASE_URL}/eliminar/${id}`, { method: 'DELETE' })
        .then(response => {
            if (!response.ok) throw new Error(`Error: ${response.status}`);
            return response.json();
        })
        .then(res => {
            actualizarDOM(id);
            swal("Mensaje", `Registro ${res.mensaje} exitosamente`, "success");
        })
        .catch(error => console.error('Error:', error));
}

function actualizarDOM(id) {
    const row = document.querySelector(`tr[data-id="${id}"]`);
    if (row) row.remove();
}

function registrar() {
    const plat = document.getElementById("plataforma").value;
    const usua = document.getElementById("usuario").value;
    const clav = document.getElementById("clave").value;

    const data = {
        plataforma: plat,
        usuario: usua,
        clave: clav
    };

    fetch(`${BASE_URL}/registro/`, {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-type": "application/json"
        }
    })
    .then(response => {
        if (!response.ok) throw new Error(`Error: ${response.status}`);
        return response.json();
    })
    .then(response => {
        if (response.mensaje === "Error") {
            swal("Mensaje", "Error en el registro", "error");
        }
        else{
            consulta_general();
            swal("Mensaje", "Registro agregado exitosamente", "success");
        }
    })
    .catch(error => console.error('Error', error));
}

function consulta_individual(id) {
    fetch(`${BASE_URL}/consulta_individual/${id}`)
    .then(response => {
        if (!response.ok) throw new Error(`Error: ${response.status}`);
        return response.json();
    })
    .then(data => {
        document.getElementById("plataforma").value = data.baul.plataforma;
        document.getElementById("usuario").value = data.baul.usuario;
        document.getElementById("clave").value = data.baul.clave;
    })
    .catch(error => console.error('Error', error));
}

function modificar(id) {
    const plat = document.getElementById("plataforma").value;
    const usua = document.getElementById("usuario").value;
    const clav = document.getElementById("clave").value;
    const data = {
        plataforma: plat,
        usuario: usua,
        clave: clav
    };
    fetch(`${BASE_URL}/actualizar/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
        headers: {
            "Content-type": "application/json"
        }
     })
     .then(response => {
        if (!response.ok) throw new Error(`Error: ${response.status}`);
        return response.json();
    })
    .then(response => {
        if (response.mensaje === "Error") {
            swal("Mensaje", "Error al actualizar el registro", "error");
        }
        else{
            consulta_general();
            swal("Mensaje", "Registro actualizado exitosamente", "success");
        }
    })
    .catch(error => console.error('Error', error));
};