import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator, ValidatorFn } from "@angular/forms";

// Создаем функцию-валидатор
export function passwordRepeatValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const password = control.get('password');
    const passwordRepeat = control.get('passwordRepeat');

    if (password && passwordRepeat && password.value !== passwordRepeat.value) {
      // Возвращаем ошибку для всей формы
      return { passwordMismatch: true };
    }
    return null;
  };
}

@Directive({
  selector: '[formGroup][appPasswordRepeat]',
  providers: [{
    provide: NG_VALIDATORS,
    useExisting: PasswordRepeatDirective,
    multi: true
  }]
})
export class PasswordRepeatDirective implements Validator {
  constructor() {
    console.log('PasswordRepeatDirective loaded');
  }

  validate(control: AbstractControl): ValidationErrors | null {
    return passwordRepeatValidator()(control);
  }
}
