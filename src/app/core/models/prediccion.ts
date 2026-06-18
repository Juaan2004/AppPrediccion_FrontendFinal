export interface Prediccion {
  id: number;
  idDistrito: number;
  nombreDistrito: string;
  anio: number;
  poblacion: number;
  gpc: number;
  cantidadResiduosReal: number;
  cantidadResiduosPred: number;
  diferencia: number;
}