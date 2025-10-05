import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(
    private http: HttpClient,
    private router: Router,
    private authService: AuthService
  ) {}

  login() {
    this.http.post<{ access_token: string, refresh_token?: string, token_type: string, expires_at: string }>(
      'http://localhost:9000/api/auth/login',
      { username: this.username, password: this.password },
      { withCredentials: true } // Sends cookies and CSRF token
    ).subscribe({
      next: (res) => {
        console.log('Tokens received:', res);
        // Store token data in AuthService
        this.authService.setTokenData(res);
        // Redirect to homepage
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error('Login failed', err);
        alert('Login failed: ' + (err.error?.message || 'Invalid credentials'));
      }
    });
  }
}