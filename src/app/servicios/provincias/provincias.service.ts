import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from '../auth.service';
import { AppConfig } from 'src/app/config/config';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProvinciasService {
  private apiUrl = `${AppConfig.apiUrl}provincia`; // Reemplaza esto con la URL de tu API
  token: string = '';

  constructor(private http: HttpClient, private authService: AuthService) {
    this.token = this.authService.getAuthToken() || '';
  }

  get(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
