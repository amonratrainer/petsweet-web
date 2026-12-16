import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { AccessTokenResult } from '@models/access-token-result';
import { User } from '@models/user';
import { lastValueFrom } from 'rxjs';
import { environment } from '../../environments/environment.prod';
import { jwtDecode } from 'jwt-decode';
import { LoginFormModel } from '@models/login-form-model';

@Service()
export class AuthService {


    private readonly httpClient = inject(HttpClient);
    private readonly _user = signal<User | null>(null);
    private readonly _accessToken = signal<string | null>(null);

    get isAuthenticated() {
        return this._user() !== null;
    }

    get user() {
        return this._user();
    }

    get token(): string | null {
        return this._accessToken();
    }

    async accessToken(model: LoginFormModel): Promise<AccessTokenResult> {
        try {
            const result = await lastValueFrom(this.httpClient.post<AccessTokenResult>(`${environment.apiBaseUrl}/api/auth/access-token`, model, { withCredentials: true }));
            this.createLogin(result.accessToken);
            return result;
        }
        catch (error) {
            return { accessToken: null };
        }
    }

    async refreshToken(): Promise<void> {
        try {
            const result = await lastValueFrom(this.httpClient.post<AccessTokenResult>(`${environment.apiBaseUrl}/api/auth/refresh-token`, {}, { withCredentials: true }));
            this.createLogin(result.accessToken);
        }
        catch (e) {
            this._user.set(null);
        }
    }

    async logOut(): Promise<boolean> {
        try {
            await lastValueFrom(this.httpClient.post(`${environment.apiBaseUrl}/api/auth/logout`, {}, { withCredentials: true }));
            this._user.set(null);
            this._accessToken.set(null);
            return Promise.resolve(true);
        }
        catch (e) {
            return Promise.resolve(false);
        }

    }

    private createLogin(accessToken: string | null) {
        this._accessToken.set(accessToken);
        if (this._accessToken() === null) {
            this._user.set(null);
            return;
        }
        const decodedToken = jwtDecode(this._accessToken()!) as any;
        this._user.set({
            id: decodedToken.sub,
            email: decodedToken.email,
            name: decodedToken.name,
            role: decodedToken.role,
            username: decodedToken.unique_name
        });
    }

}
