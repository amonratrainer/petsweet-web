import { Component, inject, isDevMode, signal } from '@angular/core';
import { form, required, FormField, email } from '@angular/forms/signals';
import { ActivatedRoute, Router } from '@angular/router';
import { LoginFormModel } from '@models/login-form-model';
import { AuthService } from '@services/auth-service';
import { CommonService } from '@services/common-service';
import { FormValidationMessage } from '@shared/form-validation-message/form-validation-message';

@Component({
  imports: [
    FormField,
    FormValidationMessage,
  ],
  selector: 'app-login',
  styles: ``,
  templateUrl: './login.html',
})
export class Login {

  protected readonly authService = inject(AuthService);
  protected readonly formModel = signal<LoginFormModel>({
    userName: isDevMode() ? 'admin@petsweet.com' : '', 
    password: isDevMode() ? '1' : '',
    isPersistent: true,
  });
  protected readonly commonService = inject(CommonService);
  protected readonly router = inject(Router);
  protected readonly activatedRoute = inject(ActivatedRoute);

  protected readonly form = form(this.formModel, schemePath => {
    required(schemePath.userName, { message: 'E-posta alanı boş bırakılamaz.' });
    email(schemePath.userName, { message: 'Geçerli bir e-posta adresi giriniz.' });
    required(schemePath.password, { message: 'Parola alanı boş bırakılamaz.' });
  });

  protected async submit(e: SubmitEvent) {
    e.preventDefault();
    this.commonService.showWaitPanel();
    const result = await this.authService.accessToken(this.formModel());

    this.commonService.hideWaitPanel();

    if (result.accessToken) {
      const returnUrl = this.activatedRoute.snapshot.queryParams['returnUrl'];
      if (returnUrl) {
        this.router.navigateByUrl(returnUrl);
      } else {
        this.router.navigate(['']);
      }
    } else {
      const dialogResult = await this.commonService.showDialog("Uyarı!", "Geçersiz kullanıcı girişi.", 'error');
    }
  }

}
