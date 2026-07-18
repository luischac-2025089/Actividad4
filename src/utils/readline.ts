import * as readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

export function preguntar(mensaje: string): Promise<string> {
    return new Promise((resolve) => {
        rl.question(mensaje, (respuesta) => {
            resolve(respuesta);
        });
    });
}

export function cerrarReadline(): void {
    rl.close();
}