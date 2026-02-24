import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { map, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthServices {
  private apiUrl = 'http://localhost:3000/users';

  constructor(private http: HttpClient, private router: Router) {}

  register(user: any): Observable<any> {
    return this.http.post(this.apiUrl, user);
  }

  login(username: string, password: string): Observable<any> {
    return this.http
      .get<any[]>(
        `${this.apiUrl}?username=${username.trim()}&password=${password.trim()}`
      )
      .pipe(
        map(users => {
          if (users.length > 0) {
            return users[0]; // devuelve el usuario
          } else {
            throw new Error('Credenciales incorrectas');
          }
        })
      );
  }
  logout() {
    localStorage.removeItem('auth');
    this.router.navigate(['/']);
  }

  isAuthenticated(): boolean {
    return localStorage.getItem('auth') === 'true';
  }
}
