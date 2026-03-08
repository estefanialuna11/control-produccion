export type EstadoOrden = 'pendiente' | 'en proceso' | 'finalizado';

export class OrdenProduccion {
  constructor(
    public id: number,
    public producto: string,
    public cantidad: number,
    public capacidadMaquina: number,
    public enMantenimiento: boolean = false,
    public estado: EstadoOrden = 'pendiente',
  ) {}

  /* Reglas
  1. no puede iniciar si excede la capacidad de la maquina
  2. no puede finalizar si no esta en proceso
  3. no se puede iniciar si la maquina esta en mantenimiento
  4. si cantidad es menor a 400 la eficiencia es baja */

  puedeIniciar(): boolean {
    return this.cantidad <= this.capacidadMaquina && !this.enMantenimiento;
  }

  iniciar(): void {
    if (this.enMantenimiento) {
      throw new Error('La maquina esta en mantenimiento');
    }

    if (this.cantidad > this.capacidadMaquina) {
      throw new Error('La cantidad excede la capacidad de la maquina');
    }

    this.estado = 'en proceso';
  }

  finalizar(): void {
    if (this.estado !== 'en proceso') {
      throw new Error('La orden debe de estar en proceso para finalizar');
    }
    this.estado = 'finalizado';
  }

  obtenerEficiencia(): string {
    if (this.cantidad > 400) {
      return 'Baja';
    }
    return 'Alta';
  }
}
