// services/orden.services.ts
import { Injectable } from '@angular/core';
import { OrdenProduccion } from '../models/orden-producccion.models';

@Injectable({ providedIn: 'root' })
export class OrdenService {
  private ordenes: OrdenProduccion[] = [
    new OrdenProduccion(1, 'Tornillo Hexagonal', 300, 500),
    new OrdenProduccion(2, 'Perno de Anclaje', 450, 600),
    new OrdenProduccion(3, 'Tuerca Mariposa', 120, 200),
    new OrdenProduccion(4, 'Arandela de Presión', 550, 800),
    new OrdenProduccion(5, 'Clavo Galvanizado', 200, 400),
    new OrdenProduccion(6, 'Remache Industrial', 350, 500)
  ];

  private ordenActual: OrdenProduccion = this.ordenes[0];

  getOrdenes() {
    return this.ordenes;
  }

  getOrden() {
    return this.ordenActual;
  }

  iniciarOrden(): void {
    this.ordenActual.iniciar();
  }

  finalizarOrden(): void {
    this.ordenActual.finalizar();
  }
}