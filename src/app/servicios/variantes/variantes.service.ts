import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from '../auth.service';
import { AppConfig } from 'src/app/config/config';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class VariantesService {
  private apiUrl = `${AppConfig.apiUrl}variantes`; // Reemplaza esto con la URL de tu API
  token: string = '';

  constructor(private http: HttpClient, private authService: AuthService) {
    this.token = this.authService.getAuthToken() || '';
  }

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  get(id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<any>(url);
  }

  getProduct(id: number): Observable<any> {
    const url = `${this.apiUrl}/product/${id}`;
    return this.http.get<any>(url);
  }

  create(user: any): Observable<any> {
    const headers = new HttpHeaders();
    headers.append('Accept', 'application/json');
    if (this.token && this.token != '') {
      headers.append('Authorization', `Bearer ${this.token}`);
    }
    const options = { headers };
    return this.http.post<any>(this.apiUrl, user, options);
  }

  update(user: any, id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    const headers = new HttpHeaders();
    headers.append('Accept', 'application/json');
    if (this.token && this.token != '') {
      headers.append('Authorization', `Bearer ${this.token}`);
    }

    const options = { headers };
    return this.http.put<any>(url, user, options);
  }

  delete(id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<any>(url);
  }
}
