import { Component, signal } from '@angular/core';
import { CartelVilchesService } from '../../services/cartel-vilches-service';
import { CartelVilchesModel, Regiones } from '../../models/cartel-vilches.model';
import { Inject, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cartel-vilches',
  imports: [ReactiveFormsModule],
  templateUrl: './cartel-vilches.html',
  styleUrl: './cartel-vilches.css',
})
export class CartelVilches {

  modo_edit = false;

  private Cartel_Vilches_Service = inject(CartelVilchesService);
  // private Router_Cartel_Vilches = inject(Router);
  private Form_Builder_Cartel_Vilches = inject(FormBuilder);

  public cartel_vilches = signal<CartelVilchesModel | null>(null);
  public regiones = signal<Regiones[]>([]);

  Form_Group_Cartel_Vilches!: FormGroup;
  
  Success_Message = '';
  Error_Message = '';

  ngOnInit(): void
  {
    this.Form_Group_Cartel_Vilches = this.Form_Builder_Cartel_Vilches.group({
      // region_id: ['', Validators.required],
      color_titulo: ['', Validators.required],
      eslogan: ['', Validators.required],
      atractivos: ['', Validators.required],
    });
    
    this.Cartel_Vilches_Service.getCartelVilches().subscribe({
      next: (get_cartel_vilches) => {
        this.cartel_vilches.set(get_cartel_vilches.data);
        
        this.Form_Group_Cartel_Vilches.patchValue({
          // region_id: this.cartel_vilches()?.region_id,
          color_titulo: this.cartel_vilches()?.color_titulo,
          eslogan: this.cartel_vilches()?.eslogan,
          atractivos: this.cartel_vilches()?.atractivos,
        });
      },
      error: (error_get_cartel_vilches) => {
        console.log(error_get_cartel_vilches);
      }
    });
    
    // this.Cartel_Vilches_Service.getRegiones().subscribe({
    //   next: (get_regiones) => {
    //     this.regiones.set(get_regiones.data);
    //   },
    //   error: (erro_get_regiones) => {console.log(erro_get_regiones)}
    // });
    
    if (this.modo_edit === false)
    {
      // this.Form_Group_Cartel_Vilches.get('region_id')?.disable();
      this.Form_Group_Cartel_Vilches.get('color_titulo')?.disable();
      this.Form_Group_Cartel_Vilches.get('eslogan')?.disable();
      this.Form_Group_Cartel_Vilches.get('atractivos')?.disable();
    }

  }
  
  LoadForm(): void
  {
    this.modo_edit = true;
    // this.Form_Group_Cartel_Vilches.get('region_id')?.enable();
    this.Form_Group_Cartel_Vilches.get('color_titulo')?.enable();
    this.Form_Group_Cartel_Vilches.get('eslogan')?.enable();
    this.Form_Group_Cartel_Vilches.get('atractivos')?.enable();
  }
  
  Edit(): void
  {
    this.Cartel_Vilches_Service.updateCartelVilches(this.Form_Group_Cartel_Vilches.value).subscribe({
      next: (put_cartel_vilches) => {
        if (put_cartel_vilches.success === true)
        {
          this.modo_edit = false;
          // console.log(put_cartel_vilches);
          
          this.Success_Message = put_cartel_vilches.message;
          
          setTimeout(() => {
            this.Success_Message = '';
          }, 4000);

          // this.Router_Cartel_Vilches.navigate(['admin-zona/informacion-general']);

          this.ngOnInit();
        }
        else
        {
          console.log(put_cartel_vilches);
          
          this.Error_Message = put_cartel_vilches.message;
        }
      },
      error: (error_put_cartel_vilches) => { console.log(error_put_cartel_vilches); }
    });
  }
  
  EditCancel()
  {
    this.modo_edit = false;

    // this.Form_Group_Cartel_Vilches.get('region_id')?.disable();
    this.Form_Group_Cartel_Vilches.get('color_titulo')?.disable();
    this.Form_Group_Cartel_Vilches.get('eslogan')?.disable();
    this.Form_Group_Cartel_Vilches.get('atractivos')?.disable();

    this.ngOnInit();
  }
}
