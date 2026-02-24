import { Component } from '@angular/core';
import { AuthServices } from '../../services/auth-services';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username: string = '';
  password: string = '';

  constructor(
    private auth: AuthServices,
    private router: Router
  ) {}

  login() {
    this.auth.login(this.username, this.password)
      .subscribe({
        next: (user) => {
          console.log('Usuario logueado:', user);
          this.router.navigate(['/staff']);
        },
        error: (err) => {
          alert('Credenciales incorrectas');
        }
      });
  }
}
