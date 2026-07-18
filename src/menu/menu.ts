import { preguntar, cerrarReadline } from "../utils/readline";
import { descargarUsuarios, mostrarUsuarios } from "../services/usuarioService";

export async function menuPrincipal(): Promise<void> {

    let opcion = "";

    while (opcion !== "0") {

        console.log("\n==========================");
        console.log("      MENÚ PRINCIPAL");
        console.log("==========================");
        console.log("1. Obtener usuarios desde la API");
        console.log("2. Ver usuarios guardados");
        console.log("0. Salir");

        opcion = await preguntar("Seleccione una opción: ");

        switch (opcion) {

            case "1":
                await descargarUsuarios();
                break;

            case "2":
                await mostrarUsuarios();
                break;

            case "0":
                console.log("Programa finalizado.");
                cerrarReadline();
                break;

            default:
                console.log("Opción no válida.");

        }

    }

}