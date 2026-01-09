import { Component } from '@angular/core';
import { UserService } from '../../services/user-service';
import { BalanceService } from '../../services/balance-service';
import { AuthService } from '../../services/auth-service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})

export class Dashboard {
  user: any;
  balance: number = 0;
  isAdmin: boolean = false;

  constructor(private userService: UserService, private balanceService: BalanceService, private authService: AuthService, private router: Router) { }

  ngOnInit() {
    this.userService.getMe().subscribe(user => {
      this.user = user;
      this.balance = user.balance;
      this.isAdmin = user.role === 'admin';
    });
  }
  recharge(amount: string | number) {
    const numericAmount = Number(amount);

    if (isNaN(numericAmount) || numericAmount <= 0) {
      return;
    }

    if (this.isAdmin) {
      this.balanceService.recharge(numericAmount).subscribe(() => {
        this.balance += numericAmount;
      });
    }
  }

  logout() {
    this.authService.logout().subscribe(() => this.router.navigate(['/login']));
  }
}
