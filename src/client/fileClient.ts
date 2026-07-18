import { readFile, writeFile } from "fs/promises";
import { Usuario } from "../models/Usuario";

const RUTA = "./src/data/usuarios.json";

export async function guardarUsuarios(usuarios: Usuario[]): Promise<void> {

    try {

        await writeFile(
            RUTA,
            JSON.stringify(usuarios, null, 2)
        );

        console.log("Usuarios guardados correctamente.");

    } catch (error) {

        console.log("Error al guardar el archivo.");
        console.log(error);

    }

}

export async function leerUsuarios(): Promise<Usuario[]> {

    try {

        const datos = await readFile(RUTA, "utf-8");

        return JSON.parse(datos);

    } catch (error) {

        console.log("Error al leer el archivo.");
        console.log(error);

        return [];

    }

}