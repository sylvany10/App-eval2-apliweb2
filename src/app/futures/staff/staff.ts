import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { StaffServices } from '../../services/staff-services';

@Component({
  selector: 'app-staff',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './staff.html',
  styleUrl: './staff.css',
})
export class Staff {
  characters: any[] = [];

  constructor(private staffServices: StaffServices) {}

  ngOnInit() {
    this.staffServices.getCharacters()
      .subscribe(data => {
        this.characters = data;
      });
  }
}
