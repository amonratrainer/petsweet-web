import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '@services/auth-service';
import { Logo } from '@shared/logo/logo';

@Component({
  imports: [
    RouterModule,
    Logo,
],
  selector: 'app-admin',
  styles: ``,
  templateUrl: './admin.html',
})
export class Admin {
  protected readonly authService = inject(AuthService);
}
