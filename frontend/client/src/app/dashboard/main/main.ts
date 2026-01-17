import { Component, OnInit } from '@angular/core';
import { BugsService } from '../../services/bugs';
import Chart from 'chart.js/auto';
import { formatMinutes } from '../../utils/time.util';

@Component({
  selector: 'app-main',
  standalone: true,
  templateUrl: './main.html',
  styleUrls: ['./main.css']
})
export class Main implements OnInit {

  bugs: any[] = [];
  insight = '';

  constructor(private bugsService: BugsService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.bugsService.getBugs().subscribe(
      (res: any) => {
        this.bugs = Array.isArray(res) ? res : [];
        this.generateCharts();
        this.generateInsight();
      },
      (err) => {
        console.error('Failed to load bugs', err);
      }
    );
  }

  generateCharts(): void {
    // destroy old charts if they exist
    Chart.getChart('typeChart')?.destroy();
    Chart.getChart('statusChart')?.destroy();
    Chart.getChart('timeChart')?.destroy();

    /* ---------------- Bug Type Chart ---------------- */
    const typeCounts: Record<string, number> = {};
    this.bugs.forEach(b => {
      if (b.type) {
        typeCounts[b.type] = (typeCounts[b.type] || 0) + 1;
      }
    });

    new Chart('typeChart', {
      type: 'pie',
      data: {
        labels: Object.keys(typeCounts),
        datasets: [{
          data: Object.values(typeCounts)
        }]
      }
    });

    /* ---------------- Status Chart ---------------- */
    const statusCounts: Record<string, number> = {};
    this.bugs.forEach(b => {
      if (b.status) {
        statusCounts[b.status] = (statusCounts[b.status] || 0) + 1;
      }
    });

    new Chart('statusChart', {
      type: 'doughnut',
      data: {
        labels: Object.keys(statusCounts),
        datasets: [{
          data: Object.values(statusCounts)
        }]
      }
    });

    /* ---------------- Time Spent Chart ---------------- */
    const labels = this.bugs.map(b => b.title || 'Bug');
    const times = this.bugs.map(b => Number(b.timeSpent) || 0);

    new Chart('timeChart', {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Time Spent (minutes)',
          data: times
        }]
      },
      options: {
        plugins: {
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const value = Number(ctx.parsed.y) || 0;
                return formatMinutes(value);
              }
            }
          }
        },
        scales: {
          y: {
            title: {
              display: true,
              text: 'Minutes'
            }
          }
        }
      }
    });
  }

  generateInsight(): void {
    if (!this.bugs.length) {
      this.insight = 'No bugs logged yet.';
      return;
    }

    const typeCounts: Record<string, number> = {};
    let totalMinutes = 0;

    this.bugs.forEach(b => {
      if (b.type) {
        typeCounts[b.type] = (typeCounts[b.type] || 0) + 1;
      }
      totalMinutes += Number(b.timeSpent) || 0;
    });

    const mostCommonType = Object.keys(typeCounts)
      .reduce((a, b) => typeCounts[a] > typeCounts[b] ? a : b);

    const avgMinutes = Math.round(totalMinutes / this.bugs.length);

    this.insight =
      `Most common bug type is "${mostCommonType}". ` +
      `Average time spent per bug is ${formatMinutes(avgMinutes)}.`;
  }


  /* helper for template if needed */
  formatTime(minutes: number): string {
    return formatMinutes(minutes);
  }
}
