import { Component } from '@angular/core';
import { BalanceService } from '../../services/balance-service';
import { UserService } from '../../services/user-service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-transfer-balance',
  imports: [FormsModule],
  templateUrl: './transfer-balance.html',
  styleUrl: './transfer-balance.css',
})

export class TransferBalance {

  nextLevelUsers: any[] = [];
  selectedUserId: string = '';
  amount: number = 0;

  constructor(private balanceService: BalanceService, private userService: UserService, private router: Router) { }

  ngOnInit() {
    this.userService.getDownline().subscribe(downline => {
      this.nextLevelUsers = downline;
    });
  }

  onSubmit() {
    this.balanceService.credit(this.selectedUserId, this.amount).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => console.error(err)
    });
  }

}
