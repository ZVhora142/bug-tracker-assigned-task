import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BugsService } from '../services/bugs';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-public-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './public-dashboard.html',
  styleUrl: './public-dashboard.css'
})
export class PublicDashboard implements OnInit {

  bugs: any[] = [];
  totalBugs = 0;
  totalUsers = 0;

  constructor(private authService:AuthService  ,private bugsService: BugsService) {}

  ngOnInit() {
    this.authService.getPublicUserCount().subscribe((res: any) => {
    this.totalUsers = res.totalUsers;
    });
    this.bugsService.getPublicBugs().subscribe((res: any[]) => {
      this.bugs = res;
      this.totalBugs = res.length;
      this.drawCharts();
    });
     
  }

  drawCharts() {
    this.drawCountChart('typeChart', 'type');
    this.drawCountChart('severityChart', 'severity');
    this.drawCountChart('statusChart', 'status');
  }

  drawCountChart(canvasId: string, field: string) {
    const counts: any = {};
    this.bugs.forEach(b => {
      counts[b[field]] = (counts[b[field]] || 0) + 1;
    });

    new Chart(canvasId, {
      type: 'pie',
      data: {
        labels: Object.keys(counts),
        datasets: [{
          data: Object.values(counts)
        }]
      }
    });
  }
}
