export function iniciarTiempo(): number {
    return Date.now();
}

export function finalizarTiempo(inicio: number): void {

    const fin = Date.now();

    console.log(`\nTiempo de ejecución: ${fin - inicio} ms`);

}