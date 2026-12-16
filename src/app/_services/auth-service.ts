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

    async accessToken(model: LoginFormModel): Promise<AccessTokenResult> {
        try {
            const result = await lastValueFrom(this.httpClient.post<AccessTokenResult>(`${environment.apiBaseUrl}/api/auth/access-token`, model));
            this._accessToken.set(result.accessToken);
            this.createLogin();
            return result;
        }
        catch (error) {
            return { accessToken: null };
        }
    }

    private createLogin() {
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
