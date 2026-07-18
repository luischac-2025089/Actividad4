import { Usuario } from "../models/Usuario";

const URL = "https://jsonplaceholder.typicode.com/users";

export async function obtenerUsuariosAPI(): Promise<Usuario[]> {

    try {

        const respuesta = await fetch(URL);

        if (!respuesta.ok) {
            throw new Error("La respuesta de la API no fue correcta.");
        }

        const datos = await respuesta.json();

        const usuarios: Usuario[] = datos.map((usuario: any) => {

            return new Usuario(
                usuario.id,
                usuario.name,
                usuario.email,
                usuario.address.city
            );

        });

        return usuarios;

    } catch (error) {

        if (error instanceof Error) {
            console.log("Error:", error.message);
        } else {
            console.log("Ocurrió un error desconocido.");
        }

        return [];

    }

}