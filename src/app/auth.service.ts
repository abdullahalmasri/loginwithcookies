import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenDataSubject = new BehaviorSubject<{
    access_token?: string,
    refresh_token?: string,
    expires_at?: string,
    token_type?: string
  } | null>(null);

  tokenData$: Observable<{
    access_token?: string,
    refresh_token?: string,
    expires_at?: string,
    token_type?: string
  } | null> = this.tokenDataSubject.asObservable();

  setTokenData(data: { access_token: string, refresh_token?: string, expires_at: string, token_type: string }) {
    this.tokenDataSubject.next(data);
  }

  clearTokenData() {
    this.tokenDataSubject.next(null);
  }

  isLoggedIn(): boolean {
    return !!this.tokenDataSubject.value?.access_token;
  }
}