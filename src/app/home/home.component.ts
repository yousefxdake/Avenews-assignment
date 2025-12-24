import { Component, ElementRef } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { kenyaPhoneValidator } from '../validators/kenya-phone.validator';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  infoForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, kenyaPhoneValidator]],
    verifyPhone: ['', [Validators.required, kenyaPhoneValidator]],
    anotherPhone: ['', kenyaPhoneValidator],
    idnumber: ['', Validators.required],
    captcha: ['', Validators.required],
    consent: ['', Validators.required],
  });

  constructor(private fb: FormBuilder, private el: ElementRef) {}

  onCaptchaResolved(token: string | null): void {
    this.infoForm.get('captcha')?.setValue(token);
  }

  onSubmit(): void {
    if (this.infoForm.invalid) {
      this.infoForm.markAllAsTouched();
      this.scrollToFirstInvalidControl();
      return;
    }

    console.log('submitting form', this.infoForm.value);
  }

  getEmailErrorMessage(): string {
    const emailControl = this.infoForm.get('email');
    if (emailControl?.hasError('required')) {
      return 'Please enter your email address';
    }
    if (emailControl?.hasError('email')) {
      return 'Please enter a valid email address';
    }
    return '';
  }

  private scrollToFirstInvalidControl(): void {
    const firstInvalidControl = this.el.nativeElement.querySelector(
      '.ng-invalid:not(form)'
    );

    if (firstInvalidControl) {
      firstInvalidControl.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      firstInvalidControl.focus?.();
    }
  }
}
