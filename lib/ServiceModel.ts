interface ServiceModel<T> {
    buscar(querry: string): Promise<T[]>
    buscarTodos(): Promise<T[]>
}
