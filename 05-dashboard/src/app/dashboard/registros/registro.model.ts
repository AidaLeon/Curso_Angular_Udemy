export interface Registro {
    id: string;
    nombre: string;
    textoPedido: string;
    estado: 'abierto' | 'cerrado';
}