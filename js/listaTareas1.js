let tareas = ["Tarea1", "Tarea2", "Tarea3"]; //Arreglo de tareas iniciales, guardara las tareas

let listaTareas = document.getElementById("listaTareas"); //Captura ul donde se listan las tareas

//funcion que muestra las tareas en el ul
function listarTareas(t) {
    //recibe un arreglo de tareas, la muestra en el ul
    listaTareas.innerHTML = "";
    t.forEach((tarea) => {
        //recorre el arreglo de tareas
        let li = document.createElement("li"); //crea un elemento li
        li.textContent = tarea; //agrega el texto de la tarea al li
        li.className = "list-group-item"; //agrega la clase list-group-item al li
        listaTareas.appendChild(li); //agrega el li al ul
    });
}

listarTareas(tareas); //Llamada a la funcion listarTareas, que muestra las tareas en el ul

//funcion que agrega tareas
function agregarTarea() {
    let inputTarea = document.getElementById("tarea").value; // Captura el valor del input de tarea
    tareas.push(inputTarea);
    listarTareas(tareas);
}

let btnAgregar = document.getElementById("btnAgregar"); //captura el boton agregar
btnAgregar.addEventListener("click", agregarTarea); //agrega un evento click al boton agregar

let btnBuscar = document.getElementById("btnBuscar"); // Captura el botón de buscar

function buscarTarea() {
    let tareaBuscada = document.getElementById("tarea").value; // Captura el valor del input de tarea
    if (tareaBuscada === "") {
        listarTareas(tareas); // Si el input está vacío, muestra todas las tareas
    } else {
        let tareasEncontradas = tareas.filter(tarea => tarea === tareaBuscada); // Filtra las tareas que coinciden
        if (tareasEncontradas.length > 0) {
            //si se encontraron tareas
            listarTareas(tareasEncontradas); //llama a la funcion ListarTareas para mostrar las tareas encontradas
        } else {
            //Si no se encontraron tareas
            Swal.fire({
                icon: "error", //tipo de mensaje
                title: "Oops...", //titulo de mensaje
                text: "No se encontraron tareas!", // texto del mensaje
                footer: "", //pie del mensaje
            });
        }
    }
}

btnBuscar.addEventListener("click", buscarTarea);

let modalEditar = new bootstrap.Modal(document.getElementById("modalEditar")); // crea un modal de bootstrap
let btnEditar = document.getElementById("btnEditar"); // Capturar el boton editar
btnEditar.addEventListener("click", buscarTareaEditar); // agrega un evento click al boton editar
let indiceEditar = 0; // variable que guarda la posicion de la tarea a editar
function buscarTareaEditar() {
    // funcion que busca tareas para editar
    let tareaBuscada = document.getElementById("tarea").value; // captura el valor del input de tarea
    let i = tareas.findIndex((tarea) => tarea === tareaBuscada); // busca la tarea en el arreglo de tareas
    if (i === -1) {
        // si no se encontro la tarea
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "No se encontraron tareas para editar, ingrese una existente!",
            footer: "",
        });
    } else {
        // si se encontro la tarea
        let tituloModal = document.getElementById("modalEditarLabel"); // captura el titulo del modal
        tituloModal.textContent = "Editando " + tareas[i]; // le asigna el texto del titulo
        modalEditar.show(); // muestra el modal
    }
}
let btnGuardar = document.getElementById("btnGuardar"); // captura el boton guardar del modal
btnGuardar.addEventListener("click", guardarTarea); // agrega un evento click al boton guardar

// funcion que guarda la tarea editada
function guardarTarea() {
    let tarea_nueva = document.getElementById("tarea_nueva").value; // captura el valor del input tarea_nueva
    tareas[indiceEditar] = tarea_nueva; // asigna la tarea nueva en la posicion guardada
    listarTareas(tareas); // llama a la funcion listarTareas para mostrar las tareas en el ul
    modalEditar.hide(); // oculta el modal
}
let modalEliminar = new bootstrap.Modal(
    document.getElementById("modalEliminar")
); // crea un modal de bootstrap a partir del id modalEliminar del html
let indiceEliminar = 0; // variable que guarda la posicion de la tarea a eliminar
let btnEliminar = document.getElementById("btnEliminar");
btnEliminar.addEventListener("click", eliminarTarea);
function eliminarTarea() {
    // funcion que busca la tarea para eliminar
    let tareaBuscada = document.getElementById("tarea").value; // captura el valor del input tarea
    let i = tareas.findIndex((tarea) => tarea === tareaBuscada); // busca la tarea en el arreglo de tareas
    if (i === -1) {
        // si no se encontro la tarea
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "No se encontro tarea para eliminar, ingrese una existente!",
            footer: "",
        });
    } else {
        // si se encontro la tarea
        indiceEliminar = i; // guarda la posicion de la tarea a eliminar
        let tituloModal = document.getElementById("modalEliminarLabel"); // captura el titulo del modal
        tituloModal.textContent = "Eliminando " + tareas[i]; // le asigna el texto del titulo
        modalEliminar.show(); // muestra el modal
    }
}

let btnDelete = document.getElementById("btnDelete"); // captura el boton eliminar del modal
btnDelete.addEventListener("click", deleteTarea); // agrega un evento click al boton eliminar

// funcion que elimina la tarea
function deleteTarea() {
    modalEliminar.hide(); // oculta el modal
    tareas.splice(indiceEliminar, 1); // elimina la tarea del arreglo
    listarTareas(tareas); // llama a la funcion listarTareas para mostrar las tareas en el ul
}
