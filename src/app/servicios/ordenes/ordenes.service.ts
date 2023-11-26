import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from '../auth.service';
import { AppConfig } from 'src/app/config/config';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OrdenesService {
  private apiUrl = `${AppConfig.apiUrl}orden`; // Reemplaza esto con la URL de tu API
  token: string = '';

  constructor(private http: HttpClient, private authService: AuthService) {
    this.token = this.authService.getAuthToken() || '';
  }

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  generaFactura(id: number): Observable<any[]> {
    const url = `${AppConfig.apiUrl}facturaelectronica/generadoc/${id}`;
    return this.http.get<any[]>(url);
  }

  getCategoria(id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<any>(url);
  }

  create(user: any): Observable<any> {
    const headers = new HttpHeaders();
    headers.append('Accept', 'application/json');
    if (this.token != '') {
      headers.append('Authorization', `Bearer ${this.token}`);
    }

    const options = { headers };
    return this.http.post<any>(this.apiUrl, user, options);
  }

  update(user: any, id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    const headers = new HttpHeaders()
      .set('Accept', 'application/json')
      .set('Authorization', `Bearer ${this.token}`);
    const options = { headers };

    return this.http.post<any>(url, user, options);
  }

  reportes(): Observable<any> {
    const url = `${this.apiUrl}/reportes/reporte`;
    return this.http.get<any>(url);
  }

  delete(id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<any>(url);
  }

  cambiarEstado(id: number, estado: any): Observable<any[]> {
    const url = `${this.apiUrl}/cambiarEstado/${id}`;
    return this.http.post<any>(url, estado);
  }
}
