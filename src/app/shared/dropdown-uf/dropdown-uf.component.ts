import { Component, inject, Input } from '@angular/core';
import { UnidadeFederativaService } from '../../core/services/unidade-federativa.service';
import { UnidadeFederativa } from '../../core/types/type';
import { map, Observable, startWith } from 'rxjs';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-dropdown-uf',
  templateUrl: './dropdown-uf.component.html',
  styleUrl: './dropdown-uf.component.scss'
})
export class DropdownUfComponent {
  ufService = inject(UnidadeFederativaService);

  @Input() label!: string;
  @Input() placeholder!: string;
  @Input() iconPrefix!: string;
  @Input() control!: FormControl;

  ufs: UnidadeFederativa[] = [];
  filteredOptions!: Observable<string[]>;

  ngOnInit() {
    this.ufService.listar().subscribe(result => this.ufs = result);
    this.filteredOptions = this.control.valueChanges.pipe(
        startWith(""),
        map(value => this._filter(value)),
    );
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();

    return this.ufs.filter(option => option.nome.toLowerCase().includes(filterValue)).map(uf => uf.nome);
  }
}
