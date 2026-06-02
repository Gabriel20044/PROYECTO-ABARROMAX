export interface Categoria {
  idcategoria: number;
  nombre: string;
}

export interface CategoriaPage {
  totalItems: number;
  data: Categoria[];
  success: boolean;
}