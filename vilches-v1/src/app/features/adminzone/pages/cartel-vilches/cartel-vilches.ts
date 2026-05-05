import { Component, signal } from '@angular/core';
import { CartelVilchesService } from '../../services/cartel-vilches-service';
import { CartelVilchesModel } from '../../models/cartel-vilches.model';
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

  Form_Group_Cartel_Vilches!: FormGroup;
  
  Success_Message = '';
  Error_Message = '';

  ngOnInit(): void
  {
    this.Form_Group_Cartel_Vilches = this.Form_Builder_Cartel_Vilches.group({
      name_color: ['', Validators.required],
      slogan: ['', Validators.required],
      main_activities: ['', Validators.required],
    });
    
    this.Cartel_Vilches_Service.getCartelVilches().subscribe({
      next: (get_cartel_vilches) => {
        this.cartel_vilches.set(get_cartel_vilches.data);
        
        this.Form_Group_Cartel_Vilches.patchValue({
          name_color: this.cartel_vilches()?.display_config.name_color, // #8cf0a8
          slogan: this.cartel_vilches()?.display_config.slogan,
          main_activities: this.cartel_vilches()?.display_config.main_activities,
        });
      },
      error: (error_get_cartel_vilches) => {
        console.log(error_get_cartel_vilches);
      }
    });
    
    if (this.modo_edit === false)
    {
      this.Form_Group_Cartel_Vilches.get('name_color')?.disable();
      this.Form_Group_Cartel_Vilches.get('slogan')?.disable();
      this.Form_Group_Cartel_Vilches.get('main_activities')?.disable();
    }

  }
  
  LoadForm(): void
  {
    this.modo_edit = true;

    this.Form_Group_Cartel_Vilches.get('name_color')?.enable();
    this.Form_Group_Cartel_Vilches.get('slogan')?.enable();
    this.Form_Group_Cartel_Vilches.get('main_activities')?.enable();
  }
  
  Edit(): void
  {
    const form_request = this.Form_Group_Cartel_Vilches.getRawValue(); // getRawValue() MEJOR PRÁCTICA QUE .value

    this.Cartel_Vilches_Service.updateCartelVilches(
      {
        display_config: 
        {
          name_color: form_request.name_color,
          slogan: form_request.slogan,
          main_activities: form_request.main_activities
        }
      }).subscribe({
      next: (put_cartel_vilches) => {
        if (put_cartel_vilches.success === true)
        {
          this.modo_edit = false;

          this.cartel_vilches.set(put_cartel_vilches.data);
          
          console.log(put_cartel_vilches);
          
          // this.Success_Message = put_cartel_vilches.message;
          
          // setTimeout(() => {
          //   this.Success_Message = '';
          // }, 4000);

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

    this.Form_Group_Cartel_Vilches.get('name_color')?.disable();
    this.Form_Group_Cartel_Vilches.get('slogan')?.disable();
    this.Form_Group_Cartel_Vilches.get('main_activities')?.disable();

    this.ngOnInit();
  }
}
