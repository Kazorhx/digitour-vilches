import { ResolveFn } from "@angular/router";
import { Inject, inject } from "@angular/core";
import { CartelVilchesService } from "../services/cartel-vilches-service";

export const Display_Vilches_Resolver: ResolveFn<any> = () =>
{
    return inject(CartelVilchesService).getCartelVilches();
}

export const Presentacion_Vilches_Resolve: ResolveFn<any> = () =>
{
    return inject(CartelVilchesService).getPresentation();
}