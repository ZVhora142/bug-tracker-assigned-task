import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BugsService } from '../../services/bugs';
import { NgIf } from '@angular/common';
import { formatMinutes } from '../../utils/time.util';
@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './edit.html',
  styleUrls: ['./edit.css']
})
export class Edit implements OnInit {

  id: any;
  bug: any = {
    title: '',
    type: '',
    description: '',
    steps: '',
    severity: 'Medium',
    resolution: '',
    status: 'Open'
  };
  timeValue: number = 0;
  timeUnit: 'minutes' | 'hours' = 'minutes';


  constructor(
    private route: ActivatedRoute,
    private bugService: BugsService,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');
    this.loadBug();
  }

  loadBug() {
    this.bugService.getBug(this.id).subscribe({
      next: (res: any) => {
        this.bug = res;
        this.timeValue = res.timeSpent;
        this.timeUnit = 'minutes';
      },
      error: (err) => {
        alert("Failed to load bug");
        console.error(err);
      }
    });
  }

  updateBug() {

  if (!this.timeValue || this.timeValue <= 0) {
    alert('Please enter time spent');
    return;
  }

  let totalMinutes = 0;

  if (this.timeUnit === 'minutes') {
    totalMinutes = this.timeValue;
  } else {
    totalMinutes = this.timeValue * 60;
  }

  const payload = {
    ...this.bug,
    timeSpent: totalMinutes
  };

  this.bugService.updateBug(this.id, payload).subscribe({
    next: () => {
      alert("Bug updated successfully");
      this.router.navigate(['/bugs']);
    },
    error: () => alert("Failed to update bug")
  });
}
previewTime(): string {
  if (!this.timeValue) return '';

  const minutes =
    this.timeUnit === 'minutes'
      ? this.timeValue
      : this.timeValue * 60;

  return formatMinutes(minutes);
}

}
