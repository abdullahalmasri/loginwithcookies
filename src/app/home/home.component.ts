import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  tokenData: { access_token?: string, refresh_token?: string, expires_at?: string, token_type?: string } | null = null;

  constructor(private http: HttpClient, private router: Router, private authService: AuthService) {
    this.authService.tokenData$.subscribe(data => {
      this.tokenData = data;
      if (!data?.access_token) {
        this.router.navigate(['/login']);
      }
    });
  }

  logout() {
    console.log("done");
    const accessToken = this.tokenData?.access_token;
    console.log("token that get "+accessToken);
    if (!accessToken) {
      console.error('No access token available');
      this.authService.clearTokenData();
      this.router.navigate(['/login']);
      return;
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    });

    console.log('header '+headers.get('Authorization'));
    this.http.post('http://localhost:9000/api/auth/logout', {}, { headers, withCredentials: true }).subscribe({
      next: () => {
        console.log('Logged out successfully');
        this.authService.clearTokenData();
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Logout failed', err);
        alert('Logout failed: ' + (err.error?.message || 'Error during logout'));
        // this.authService.clearTokenData();
        // this.router.navigate(['/login']);
      }
    });
  }
}