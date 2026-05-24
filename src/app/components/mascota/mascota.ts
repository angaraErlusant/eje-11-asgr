import { Component, OnInit } from '@angular/core';
import { MascotaModel } from '../../models/mascota.model';
import { FormsModule } from '@angular/forms';
import { MascotaService } from '../../servicees/mascota.service';

@Component({
  selector: 'app-mascotas',
  imports: [FormsModule],
  templateUrl: './mascota.html',
  styleUrl: './mascota.css',
})
export class Mascota implements OnInit {

  mascotas: MascotaModel[] = [];

  mascota: MascotaModel = {
    id: 0,
    nombre: "",
    edad: 0
  }

  enEdicion = false;

  constructor(private mascotaService: MascotaService) { }

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.mascotas = this.mascotaService.findAll();
  }

  guardar() {
    if (this.enEdicion) {
      this.mascotaService.update({
        ...this.mascota
      })
      this.enEdicion = false;
    }
    else {
      this.mascotaService.save({
        nombre: this.mascota.nombre,
        edad: this.mascota.edad,
        id: this.mascota.id
      });
    }

    this.listar(); 
    this.limpiar(); 
  }

  eliminar(id: number) {
    this.mascotaService.delete(id);
    this.listar();
  }

  actualizar(mascotaActualizar: MascotaModel) {
    // Mostrar datos en el formulario
    this.mascota = {
      ...mascotaActualizar
    };
    this.enEdicion = true;
  }

  limpiar() {
    this.mascota = {
      id: 0,
      nombre: '',
      edad: 0
    }; 
    this.enEdicion = false; 
  }
}