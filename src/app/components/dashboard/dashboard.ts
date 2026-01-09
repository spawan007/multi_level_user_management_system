import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { UserService } from '../../services/user-service';
import { BalanceService } from '../../services/balance-service';
import { AuthService } from '../../services/auth-service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  user: any = null;
  balance = 0;
  isAdmin = false;
  loading = true;

  constructor(
    private userService: UserService,
    private balanceService: BalanceService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.fetchUser();
  }

  private fetchUser(): void {
    this.loading = true;

    this.userService.getMe().subscribe({
      next: (user_data) => {
        if (!user_data) {
          this.redirectToLogin();
          return;
        }

        this.user = user_data;
        this.balance = Number(user_data.balance) || 0;
        this.isAdmin = user_data.role?.toLowerCase() === 'admin';
        this.loading = false;

        this.cdr.detectChanges();
      },
      error: () => {
        this.redirectToLogin();
      }
    });
  }

  recharge(amount: string | number): void {
    const numericAmount = Number(amount);
    if (!this.isAdmin || isNaN(numericAmount) || numericAmount <= 0) return;

    this.balanceService.recharge(numericAmount).subscribe(() => {
      this.balance += numericAmount;
      this.cdr.markForCheck(); 
    });
  }

  logout(): void {
    this.authService.logout().subscribe(() => {
      this.redirectToLogin();
    });
  }

  private redirectToLogin(): void {
    this.loading = false;
    this.router.navigate(['/login']);
  }
}
