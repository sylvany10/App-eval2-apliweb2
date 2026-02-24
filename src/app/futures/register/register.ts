import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthServices } from '../../services/auth-services';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  username = '';
  password = '';

  constructor(private auth: AuthServices, private router: Router) {}

  register() {
    this.auth.register({
      username: this.username,
      password: this.password
    }).subscribe(() => {
      alert('Usuario registrado');
      this.router.navigate(['/']);
    });
  }
}
