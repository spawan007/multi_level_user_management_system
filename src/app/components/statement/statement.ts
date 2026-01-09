import { Component } from '@angular/core';
import { BalanceService } from '../../services/balance-service';
import { UserService } from '../../services/user-service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-statement',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './statement.html',
  styleUrl: './statement.css',
})
export class Statement {
  transactions: any[] = [];
  user: any;

  constructor(private balanceService: BalanceService, private userService: UserService) { }

  ngOnInit() {
    this.userService.getMe().subscribe(user => this.user = user);
    this.balanceService.getStatement().subscribe(trans => {
      this.transactions = trans;
    });
  }
}
