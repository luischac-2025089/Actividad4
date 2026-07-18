import { obtenerUsuariosAPI } from "../api/apiService";
import { guardarUsuarios, leerUsuarios } from "../client/fileClient";
import { iniciarTiempo, finalizarTiempo } from "../utils/tiempo";

export async function descargarUsuarios(): Promise<void> {

    const inicio = iniciarTiempo();

    const usuarios = await obtenerUsuariosAPI();

    if (usuarios.length === 0) {
        console.log("No se obtuvieron usuarios.");
        return;
    }

    await guardarUsuarios(usuarios);

    finalizarTiempo(inicio);

}

export async function mostrarUsuarios(): Promise<void> {

    const usuarios = await leerUsuarios();

    if (usuarios.length === 0) {
        console.log("No hay usuarios guardados.");
        return;
    }

    usuarios.forEach((usuario) => {

        console.log("------------------------------");
        console.log(`ID: ${usuario.id}`);
        console.log(`Nombre: ${usuario.nombre}`);
        console.log(`Correo: ${usuario.correo}`);
        console.log(`Ciudad: ${usuario.ciudad}`);

    });

}