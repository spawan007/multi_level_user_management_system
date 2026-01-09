import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { RecaptchaModule } from 'ng-recaptcha';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule, RecaptchaModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})

export class Login {
  username = '';
  password = '';
  captchaToken: string | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  onCaptchaResolved(token: string | null) {
    this.captchaToken = token;
  }
  onSubmit() {
    if (!this.captchaToken) {
      return;
    }

    console.log('data', {
      username: this.username,
      password: this.password,
      captchaToken: this.captchaToken
    });
    // this.router.navigate(['/dashboard']);
    this.authService
      .login(this.username, this.password, this.captchaToken)
      .subscribe({
        next: () => this.router.navigate(['/dashboard']),
        error: err => console.error(err),
      });
  }
}
