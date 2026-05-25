import { NgModule } from "@angular/core";
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { BannerComponent } from './banner/banner.component';
import { CardComponent } from './card/card.component';
import { ContainerComponent } from './container/container.component';
import { CardBuscaComponent } from './card-busca/card-busca.component';
import { CardDepoimentoComponent } from './card-depoimento/card-depoimento.component';
import { FormBuscaComponent } from './form-busca/form-busca.component';
import { ModalComponent } from './modal/modal.component';
import { DropdownUfComponent } from './dropdown-uf/dropdown-uf.component';
import { BotaoControleComponent } from './botao-controle/botao-controle.component';
import { SeletorPassageiroComponent } from './seletor-passageiro/seletor-passageiro.component';
import { FormBaseComponent } from './form-base/form-base.component';
import { PassagemComponent } from './passagem/passagem.component';
import { FiltrosComplementaresComponent } from './form-busca/filtros-complementares/filtros-complementares.component';
import { LabelComponent } from './form-busca/filtros-complementares/label/label.component';
import { CompanhiasComponent } from './form-busca/filtros-complementares/companhias/companhias.component';
import { ParadasComponent } from './form-busca/filtros-complementares/paradas/paradas.component';
import { PrecosComponent } from './form-busca/filtros-complementares/precos/precos.component';
import { PassagemDestaqueComponent } from './passagem-destaque/passagem-destaque.component';
import { CommonModule } from "@angular/common";
import { MaterialModule } from "../core/material/material.module";
import { ReactiveFormsModule } from "@angular/forms";

@NgModule({
    declarations: [
        HeaderComponent,
        FooterComponent,
        BannerComponent,
        CardComponent,
        ContainerComponent,
        CardBuscaComponent,
        CardDepoimentoComponent,
        FormBuscaComponent,
        ModalComponent,
        DropdownUfComponent,
        BotaoControleComponent,
        SeletorPassageiroComponent,
        FormBaseComponent,
        ContainerComponent,
        PassagemComponent,
        FiltrosComplementaresComponent,
        LabelComponent,
        CompanhiasComponent,
        ParadasComponent,
        PrecosComponent,
        PassagemDestaqueComponent
    ],
    imports: [
        CommonModule,
        MaterialModule,
        ReactiveFormsModule
    ],
    exports: [
        HeaderComponent,
        FooterComponent,
        BannerComponent,
        CardComponent,
        ContainerComponent,
        CardBuscaComponent,
        CardDepoimentoComponent,
        FormBuscaComponent,
        ModalComponent,
        DropdownUfComponent,
        BotaoControleComponent,
        SeletorPassageiroComponent,
        FormBaseComponent,
        ContainerComponent,
        PassagemComponent,
        FiltrosComplementaresComponent,
        LabelComponent,
        CompanhiasComponent,
        ParadasComponent,
        PrecosComponent,
        PassagemDestaqueComponent
    ]
})
export class SharedModule { }