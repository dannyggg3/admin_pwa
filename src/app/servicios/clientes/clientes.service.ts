import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from '../auth.service';
import { AppConfig } from 'src/app/config/config';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClientesService {
  private apiUrl = `${AppConfig.apiUrl}categorias`; // Reemplaza esto con la URL de tu API
  token: string = '';

  constructor(private http: HttpClient, private authService: AuthService) {
    this.token = this.authService.getAuthToken() || '';
  }

  getClientes(): Observable<any[]> {


    const headers = new HttpHeaders()
    .set('Accept', 'application/json')
    .set('Authorization', `Bearer ${this.token}`);




    const options = { headers };

    return this.http.get<any[]>(`${AppConfig.apiUrl}usuariosClientes`, options);
  }



  getCategorias(): Observable<any[]> {

    console.log(this.token);


    return this.http.get<any[]>(this.apiUrl);
  }

  getCategoria(id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<any>(url);
  }

  create(user: FormData): Observable<any> {
    const headers = new HttpHeaders();
    headers.append('Accept', 'application/json');
    if (this.token != '') {
      headers.append('Authorization', `Bearer ${this.token}`);
    }

    const options = { headers };
    return this.http.post<any>(this.apiUrl, user, options);
  }

  update(user: FormData, id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    const headers = new HttpHeaders();
    headers.append('Accept', 'application/json');
    if (this.token != '') {
      headers.append('Authorization', `Bearer ${this.token}`);
    }

    const options = { headers };
    return this.http.post<any>(url, user, options);
  }

  delete(id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<any>(url);
  }
}
