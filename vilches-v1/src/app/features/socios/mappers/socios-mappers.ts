import { CategoriaModel } from "../models/categorias.model";
import { SociosModel } from "../models/socios.model";
import { ResponceSocios, ResponseCategorias } from "../responses/responsesocios";

export class SociosMappers {

    static FromResponseToModelSocios(model_socios: ResponceSocios): SociosModel {
        return {
            id: model_socios.id,
            business_name: model_socios.business_name,
            description: model_socios.description,
            category_id: model_socios.category_id,
            category_name: model_socios.category_name,
            main_image_url: model_socios.main_image_url
        }
    };

    static FromResponseToModelCategorias(model_socios_categorias: ResponseCategorias): CategoriaModel {
        return {
            id: model_socios_categorias.id,
            name: model_socios_categorias.name,
        }
    }

    static FromResponseToModleSociosIndex(response_socios_index: ResponceSocios[]): SociosModel[] {
        return response_socios_index.map(this.FromResponseToModelSocios);
    }

    static FromResponseToModleSociosCategoriasIndex(response_socios_categorias_index: ResponseCategorias[]): CategoriaModel[] {
        return response_socios_categorias_index.map(this.FromResponseToModelCategorias);
    }
}