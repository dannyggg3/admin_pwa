import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from '../auth.service';
import { AppConfig } from 'src/app/config/config';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NosotrosService {
  private apiUrl = `${AppConfig.apiUrl}nosotros`; // Reemplaza esto con la URL de tu API
  token: string = '';

  constructor(private http: HttpClient, private authService: AuthService) {
    this.token = this.authService.getAuthToken() || '';
  }

  get(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  update(data: FormData, id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    const headers = new HttpHeaders()
      .set('Accept', 'application/json')
      .set('Authorization', `Bearer ${this.token}`);
    const options = { headers };

    return this.http.post<any>(url, data, options);
  }
}
