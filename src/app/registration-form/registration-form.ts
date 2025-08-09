import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registration-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './registration-form.html',
  styleUrls: ['./registration-form.css']
})
export class RegistrationFormComponent implements OnInit {
  registrationForm!: FormGroup;
  showAlert: boolean = false;
  alertMessage: string = '';

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.registrationForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      gender: [''],
      country: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.registrationForm.valid) {
      if (this.registrationForm.get('password')?.value === this.registrationForm.get('confirmPassword')?.value) {
        const userData = {
          name: this.registrationForm.get('name')?.value,
          email: this.registrationForm.get('email')?.value,
          gender: this.registrationForm.get('gender')?.value || 'Not selected',
          country: this.registrationForm.get('country')?.value
        };
        sessionStorage.setItem('formData', JSON.stringify(userData));

        this.alertMessage = 'Saved Successfully';
        this.showAlert = true;

        setTimeout(() => {
          this.router.navigate(['/info']);
          this.showAlert = false;
        }, 1500);

      } else {
        this.alertMessage = 'Incorrect password. Please try again.';
        this.showAlert = true;
        this.registrationForm.get('password')?.reset();
        this.registrationForm.get('confirmPassword')?.reset();
      }
    }
  }

  onCloseAlert(): void {
    this.showAlert = false;
  }
}