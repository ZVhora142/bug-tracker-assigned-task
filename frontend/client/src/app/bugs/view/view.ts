import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BugsService } from '../../services/bugs';
import { DatePipe, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { formatMinutes } from '../../utils/time.util';
@Component({
  selector: 'app-view',
  standalone: true,
  imports: [DatePipe, NgIf, RouterLink],
  templateUrl: './view.html',
  styleUrls: ['./view.css']
})
export class View implements OnInit {

  id: any;
  bug: any = null;

  constructor(private route: ActivatedRoute, private bugsService: BugsService) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');
    this.loadBug();
  }

  loadBug() {
    this.bugsService.getBug(this.id).subscribe({
      next: (res: any) => this.bug = res,
      error: (err) => console.error(err)
    });
  }
  formatTime(min:number){
    return formatMinutes(min);
  }
}
