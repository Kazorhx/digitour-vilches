export interface RequestServicioCreate {
    title: string;
    description: string;
    // main_image se envía como FormData
}

export interface RequestServicioUpdate {
    title: string;
    description: string;
}
