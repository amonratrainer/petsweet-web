import { Component, input } from '@angular/core';
import { ValidationError } from '@angular/forms/signals';

@Component({
  imports: [],
  selector: 'app-form-validation-message',
  styles: ``,
  templateUrl: './form-validation-message.html',
})
export class FormValidationMessage {


  readonly errors = input.required<ValidationError.WithFieldTree[]>()

}
