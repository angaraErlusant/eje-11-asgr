import { Injectable } from '@angular/core';
import { MascotaModel } from '../models/mascota.model';

@Injectable({
  providedIn: 'root',
})
export class MascotaService {
  // Datos in memory, sin consumo de API
  mascotas: MascotaModel[] = [];
  idContador: number = 0;

  constructor() {
    this.mascotas = [
      {
        id: 1,
        nombre: "Tepepin",
        edad: 11
      },
      {
        id: 2,
        nombre: "Tepepon",
        edad: 10
      }
    ];

    this.idContador = 3; 
  }

  save(mascotaNueva: MascotaModel) {
    const nuevaMascota: MascotaModel = {
      id: this.idContador++,
      nombre: mascotaNueva.nombre,
      edad: mascotaNueva.edad
    }; 

    this.mascotas.push(nuevaMascota); 
    console.log(nuevaMascota); // para depurar
  }

  findById() {

  }

  findAll() {
    return this.mascotas; 
  }

  delete(id: number) {
    // Regresa un arreglo con los elementos que no cumplen con la condicion dada, en este caso, los que no tengan diferente ID, osea, los que tengan el mismo ID
    this.mascotas = this.mascotas.filter((mascota=>mascota.id!=id));

  }

  update(mascotaUpdate: MascotaModel) {
    const indiceActualizar = this.mascotas.findIndex((mascota)=>mascota.id==mascotaUpdate.id); 
    if (indiceActualizar !== -1) {
      this.mascotas[indiceActualizar] = { ...mascotaUpdate };
    }
  }
}