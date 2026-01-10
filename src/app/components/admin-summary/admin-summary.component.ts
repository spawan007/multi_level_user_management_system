import { Component, ChangeDetectorRef } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-summary',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './admin-summary.component.html',
  styleUrl: './admin-summary.component.css'
})
export class AdminSummaryComponent {
  summary: any[] = [];

  constructor(
    private adminService: AdminService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.adminService.getSummary().subscribe(summary => {
      this.summary = summary;
      this.cdr.detectChanges();
    });
  }
}
