interface Bug {
  _id: string;
  title: string;
  type: string;
  severity: string;
  status: string;
  timeSpent: number;
  createdAt: string;
}

import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BugsService } from '../../services/bugs';
import { Router, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { formatMinutes } from '../../utils/time.util';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, DatePipe, NgFor],
  templateUrl: './list.html',
  styleUrls:['list.css']
})
export class List implements OnInit {

  bugs: any[] = [];
  filteredBugs: any[] = [];

  searchText: string = '';
  filterSeverity: string = '';
  filterStatus: string = '';

  constructor(private bugsService: BugsService, private router: Router) {}

  ngOnInit() {
    this.fetchBugs();
  }

  fetchBugs() {
  this.bugsService.getBugs().subscribe({
    next: (res: any) => {
      this.bugs = res as any[];          // <-- FIXED
      this.filteredBugs = res as any[];  // <-- FIXED
    },
    error: () => alert("Failed to load bugs")
  });
}


  filterBugs() {
    this.filteredBugs = this.bugs.filter(bug => {
      return (
        bug.title.toLowerCase().includes(this.searchText.toLowerCase()) &&
        (this.filterSeverity ? bug.severity === this.filterSeverity : true) &&
        (this.filterStatus ? bug.status === this.filterStatus : true)
      );
    });
  }

  editBug(id: string) {
    this.router.navigate(['/bugs/edit', id]);
  }

  viewBug(id: string) {
    this.router.navigate(['/bugs/view', id]);
  }

  deleteBug(id: string) {
    if (confirm("Are you sure you want to delete?")) {
      this.bugsService.deleteBug(id).subscribe({
        next: () => {
          alert("Bug deleted");
          this.fetchBugs();
        },
        error: () => alert("Failed to delete bug")
      });
    }
  }
  formatTime(min:number){
    return formatMinutes(min);
  }
}
