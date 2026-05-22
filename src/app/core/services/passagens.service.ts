import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PassagensService {
  private httpClient = inject(HttpClient);

  private url = environment.apiUrl;

  getPassagens(search: any) {
    const params = search;
    return this.httpClient.get(`${this.url}/passagem/search`, { params })
  }
}
