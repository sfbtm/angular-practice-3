import { Component, inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { Establecimiento } from 'src/app/interfaces/establecimiento/establecimiento';
import { EstablecimientoService } from 'src/app/services/establecimiento.service';

@Component({
  selector: 'app-establecimientos',
  templateUrl: './establecimientos.component.html',
  styleUrls: ['./establecimientos.component.css']
})
export class EstablecimientosComponent implements OnInit {


  // Inyectar servicio y formBuilder
  private establecimientoService = inject(EstablecimientoService);
  private formBuilder = inject(FormBuilder);


  // Inicializar formulario de establecimiento
  public establecimientoForm : FormGroup = this.formBuilder.group({
  nit: [''],
  razonSocial: [''],
  descripcion: [''],
  telefono: [''],
  latitud: [0],
  longitud: [0],
  direccion: [''],
  categoriaId: [0],
  barrioId: [0],
  imagen: [''],
  osmId: [''],
  horarios: this.formBuilder.array([]) // array de formularios
  })


  get horarios() {
    return this.establecimientoForm.get('horarios') as FormArray;
  }

    agregarHorario() {
    this.horarios.push(this.crearHorario());
  }


  // funcion para crear un horario dentro del form
  crearHorario(): FormGroup {
  return this.formBuilder.group({
    diaSemana: [''],
    horaApertura: [''],
    horaCierre: [''],
    cerrado: []
  });
}



  // al incializar el componente:
  ngOnInit(): void {
    this.GetEstablecimientos();
  }
  

  // Lista de establecimientos para el GET
  public establecimientosLista : Establecimiento[] = [];
  GetEstablecimientos(){
    const nit = ""
    const razonSocial = ""
    const terceroId = ""
    this.establecimientoService.GetEstablecimientos(nit,razonSocial,terceroId). subscribe({
      next: (value) => {
        this.establecimientosLista = value.detalle!;
        alert()
      },
      error: (err) => {

      }
    })
  }

  // Funcion de establecimientos para POST
  PostEstablecimientos(){
    this.establecimientoService.PostEstablecimiento(this.establecimientoForm.value).subscribe({
      next: (value) => {
        alert(value.mensaje)
      },
      error: (err) => {
        alert(err.error.mensaje)
      }
    })
  }

  // funcion para editar un establecimiento (PUT)

  PutEstablecimiento(){
    this.establecimientoService.PutEstablecimiento(this.establecimientoForm.value).subscribe({
      next: (value) => {
        alert(value.mensaje)
      },
      error: (err) => {
        alert(err.error.mensaje)
      }
    })

    
  }
}
