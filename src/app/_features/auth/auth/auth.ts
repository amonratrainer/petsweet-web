import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Logo } from '@shared/logo/logo';


@Component({
  imports: [
    RouterModule,
    Logo
],
  selector: 'app-auth',
  styles: ``,
  templateUrl: './auth.html',
})
export class Auth {}
