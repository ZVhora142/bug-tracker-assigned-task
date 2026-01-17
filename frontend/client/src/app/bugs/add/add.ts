import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BugsService } from '../../services/bugs';
import { Router } from '@angular/router';
import { NgIf } from '@angular/common';
import { formatMinutes } from '../../utils/time.util';

@Component({
  selector: 'app-add',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './add.html',
  styleUrls: ['./add.css']
})
export class Add {

  bug = {
    title: '',
    type: '',
    description: '',
    steps: '',
    severity: 'Medium',
    resolution: '',
    status: 'Open'
  };
  timeValue: number | null = null;
  timeUnit: 'minutes' | 'hours' = 'minutes';

  constructor(private bugService: BugsService, private router: Router) {}

createBug() {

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

  this.bugService.checkDuplicate(this.bug.title).subscribe((res: any) => {

    if (res.exists) {
      const confirmFix = confirm(
        `A similar bug already exists:\n\n"${res.bug.title}"\n\nDo you still want to add this bug?`
      );
      if (!confirmFix) return;
    }

    this.bugService.addBug(payload).subscribe({
      next: () => {
        alert("Bug added successfully");
        this.router.navigate(['/bugs']);
      },
      error: () => alert("Failed to add bug")
    });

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
