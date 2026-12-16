import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '@services/auth-service';
import { CommonService } from '@services/common-service';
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
  protected readonly commonService = inject(CommonService);
  protected readonly router = inject(Router);

  protected async logOut() {
    const result = await this.commonService.showDialog("Uyarı!", "Oturumunuz kapatılacaktır. Devam etmek istiyor musunuz?", 'warning', true);
    if (result === 'ok') {
      const logoutResult = await this.authService.logOut();
      if (logoutResult) {
        this.router.navigate(['']);
      } else {
        this.commonService.showDialog("Hata!", "Oturum kapatma işleminiz başarısız oldu.", 'error');
      }
    }
  }
}
