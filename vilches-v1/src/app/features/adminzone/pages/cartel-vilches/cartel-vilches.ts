import { Component, signal, ElementRef, AfterViewInit, OnInit } from '@angular/core';
import { CartelVilchesService } from '../../services/cartel-vilches-service';
import { CartelVilchesModel, Presentation } from '../../models/cartel-vilches.model';
import { Inject, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

declare var bootstrap: any;

@Component({
  selector: 'app-cartel-vilches',
  imports: [ReactiveFormsModule],
  templateUrl: './cartel-vilches.html',
  styleUrl: './cartel-vilches.css',
})
export class CartelVilches implements OnInit, AfterViewInit {

  modo_edit_cartel_vilches = false;
  modo_edit_presentation = false;

  private Cartel_Vilches_Service = inject(CartelVilchesService);
  // private Router_Cartel_Vilches = inject(Router);
  private Form_Builder_Cartel_Vilches = inject(FormBuilder);
  private Form_Builder_Presentation = inject(FormBuilder);
  private Activated_Route = inject(ActivatedRoute);
  private elementRef = inject(ElementRef);

  public cartel_vilches = signal<CartelVilchesModel | null>(null);
  public presentation = signal<Presentation | null>(null);

  Form_Group_Cartel_Vilches!: FormGroup;
  Form_Group_Presentation!: FormGroup;
  
  Success_Message = '';
  Error_Message = signal<string>('');

  Success_Message_Presentacion = '';
  Error_Message_Presentacion = signal<string>('');

  ngOnInit(): void
  {
    this.LoadDisplay();
    this.LoadPresentacion();
  }

  ngAfterViewInit(): void {
    const tooltipTriggerList = this.elementRef.nativeElement.querySelectorAll(
      '[data-bs-toggle="tooltip"]'
    );

    tooltipTriggerList.forEach((tooltipTriggerEl: HTMLElement) => {
      new bootstrap.Tooltip(tooltipTriggerEl);
    });
  }
  
  LoadDisplay(): void
  {
    this.Form_Group_Cartel_Vilches = this.Form_Builder_Cartel_Vilches.group({
      name_color: ['', [Validators.required]],
      slogan: ['', [Validators.required]],
      main_activities: ['', [Validators.required]],
    });

    const get_cartel_vilches = this.Activated_Route.snapshot.data['display'];

    this.cartel_vilches.set(get_cartel_vilches.data);
    
    this.Form_Group_Cartel_Vilches.patchValue({
      name_color: this.cartel_vilches()?.display_config.name_color, // #8cf0a8
      slogan: this.cartel_vilches()?.display_config.slogan,
      main_activities: this.cartel_vilches()?.display_config.main_activities,
    });

    // this.Cartel_Vilches_Service.getCartelVilches().subscribe({
    //   next: (get_cartel_vilches) => {
    //   },
    //   error: (error_get_cartel_vilches) => {
    //     console.log(error_get_cartel_vilches);
    //   }
    // });

    if (this.modo_edit_cartel_vilches === false)
    {
      this.Form_Group_Cartel_Vilches.get('name_color')?.disable();
      this.Form_Group_Cartel_Vilches.get('slogan')?.disable();
      this.Form_Group_Cartel_Vilches.get('main_activities')?.disable();
    }
  }

  LoadPresentacion(): void
  {
    this.Form_Group_Presentation = this.Form_Builder_Presentation.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      url_address: ['', Validators.required],
    });

    const get_presentation = this.Activated_Route.snapshot.data['presentacion'];
    this.presentation.set(get_presentation.data);
    
    this.Form_Group_Presentation.patchValue({
      title: this.presentation()?.title,
      description: this.presentation()?.description,
      url_address: this.presentation()?.url_address,
    });
    
    // this.Cartel_Vilches_Service.getPresentation().subscribe({
    //   next: (get_presentation) => {
    //     // console.log(get_presentation);

    //   },
    //   error: (error_get_presentation) => {
    //     console.log(error_get_presentation);
    //   }
    // });

    if (this.modo_edit_presentation === false)
    {
      this.Form_Group_Presentation.get('title')?.disable();
      this.Form_Group_Presentation.get('description')?.disable();
      this.Form_Group_Presentation.get('url_address')?.disable();
    }
  }
  
  LoadForm(): void
  {
    this.modo_edit_cartel_vilches = true;

    this.Form_Group_Cartel_Vilches.get('name_color')?.enable();
    this.Form_Group_Cartel_Vilches.get('slogan')?.enable();
    this.Form_Group_Cartel_Vilches.get('main_activities')?.enable();
  }

  LoadFormPresentacion(): void
  {
    this.modo_edit_presentation = true;

    this.Form_Group_Presentation.get('title')?.enable();
    this.Form_Group_Presentation.get('description')?.enable();
    this.Form_Group_Presentation.get('url_address')?.enable();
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
          this.modo_edit_cartel_vilches = false;

          this.cartel_vilches.set(put_cartel_vilches.data);
          
          this.Form_Group_Cartel_Vilches.patchValue({
            name_color: put_cartel_vilches.data.display_config.name_color, // #8cf0a8
            slogan: put_cartel_vilches.data.display_config.slogan,
            main_activities: put_cartel_vilches.data.display_config.main_activities,
          });
          
          console.log(put_cartel_vilches);
          
          this.Success_Message = put_cartel_vilches.message;
          
          setTimeout(() => {
            this.Success_Message = '';
          }, 3000);

          this.Form_Group_Cartel_Vilches.get('name_color')?.disable();
          this.Form_Group_Cartel_Vilches.get('slogan')?.disable();
          this.Form_Group_Cartel_Vilches.get('main_activities')?.disable();

          // this.Router_Cartel_Vilches.navigate(['admin-zona/informacion-general']);

          // this.LoadDisplay();
        }
        else
        {
          console.log(put_cartel_vilches);
          
          this.Error_Message.set(put_cartel_vilches.message);

          setTimeout(() => {
            this.Error_Message.set('');
          }, 3000);
        }
      },
      error: (error_put_cartel_vilches) => {
        this.Error_Message.set(error_put_cartel_vilches.error?.message);
        console.log(error_put_cartel_vilches); 
      }
    });
  }

  EditPresentacion(): void
  {
    this.Cartel_Vilches_Service.updatePresentation(this.Form_Group_Presentation.getRawValue()).subscribe({
      next: (put_presentacion) => {
        
        if (put_presentacion.success === true)
        {
          this.modo_edit_presentation = false;
          
          this.presentation.set(put_presentacion.data);
          console.log(put_presentacion);
          this.Success_Message_Presentacion = put_presentacion.message;
            
          setTimeout(() => {
            this.Success_Message_Presentacion = '';
          }, 3000);

          this.Form_Group_Presentation.patchValue({
            title: put_presentacion.data.title,
            description: put_presentacion.data.description,
            url_address: put_presentacion.data.url_address,
          });

          this.Form_Group_Presentation.get('title')?.disable();
          this.Form_Group_Presentation.get('description')?.disable();
          this.Form_Group_Presentation.get('url_address')?.disable();

          // this.LoadPresentacion();
        }
        else
        {
          console.log(put_presentacion);
          this.Error_Message_Presentacion.set(put_presentacion.message);
            
          setTimeout(() => {
            this.Error_Message_Presentacion.set('');
          }, 3000);
        }
      },
      error: (error_put_presentacion) => {

        this.Error_Message_Presentacion.set(error_put_presentacion.error?.message + '! Campos incompletos o inválidos');
        setTimeout(() => {
          this.Error_Message_Presentacion.set('');
        }, 3000);

        console.log(error_put_presentacion); 
      }
    });
  }
  
  EditCancel()
  {
    this.modo_edit_cartel_vilches = false;
    
    this.Form_Group_Cartel_Vilches.get('name_color')?.disable();
    this.Form_Group_Cartel_Vilches.get('slogan')?.disable();
    this.Form_Group_Cartel_Vilches.get('main_activities')?.disable();
    
    this.LoadDisplay();
  }
  
  EditCancelPresentacion()
  {
    this.modo_edit_presentation = false;

    this.Form_Group_Presentation.get('title')?.disable();
    this.Form_Group_Presentation.get('description')?.disable();
    this.Form_Group_Presentation.get('url_address')?.disable();

    this.LoadPresentacion();
  }
}
