import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

export interface RegisterRequest {
    user_type: string;
    first_name: string;
    last_name: string;
    nickname: string;
    email: string;
    password: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private baseUrl = environment.api.auth;

constructor(private http: HttpClient) {}

register(data: RegisterRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, data);
}

login(data: LoginRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, data);
    }
}
