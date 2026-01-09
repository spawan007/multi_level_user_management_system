import { Component } from '@angular/core';
import { UserService } from '../../services/user-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-downline',
  imports: [CommonModule],
  templateUrl: './downline.html',
  styleUrl: './downline.css',
})
export class Downline {
  downline: any[] = [];
  constructor(private userService: UserService) { }
  ngOnInit() {
    this.userService.getDownline().subscribe(downline => {
      this.downline = downline;
    });
  }
}
