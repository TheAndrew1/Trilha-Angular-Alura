import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { MaterialModule } from "../core/material/material.module";
import { SharedModule } from "../shared/shared.module";
import { HomeComponent } from "./home.component";
import { CardBuscaComponent } from "./card-busca/card-busca.component";
import { CardDepoimentoComponent } from "./card-depoimento/card-depoimento.component";
import { HomeRoutingModule } from "./home-routing.module";

@NgModule({
    declarations: [
        HomeComponent,
        CardBuscaComponent,
        CardDepoimentoComponent
    ],
    imports: [
        CommonModule,
        MaterialModule,
        SharedModule,
        HomeRoutingModule
    ],
    exports: [
        HomeComponent,
        CardBuscaComponent,
        CardDepoimentoComponent
    ]
})
export class HomeModule { }