import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Companhia } from '../types/type';

@Injectable({
  providedIn: 'root'
})
export class CompanhiaService {
  private httpClient = inject(HttpClient);

  private apiUrl: string = environment.apiUrl;

  listar() {
    return this.httpClient.get<Companhia[]>(`${this.apiUrl}/companhias`);
  }
}