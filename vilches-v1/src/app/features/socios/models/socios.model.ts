import { SafeHtml } from '@angular/platform-browser';

export interface SociosModel {
    id: number;
    business_name: string;
    description: string;
    category_id: number;
    category_name: string;
    main_image_url: string;
    descripcionSegura?: SafeHtml;
}