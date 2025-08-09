import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-info.html',
  styleUrls: ['./user-info.css']
})
export class UserInfoComponent implements OnInit {
  userData: any;

  constructor() { }

  ngOnInit(): void {
    const savedData = sessionStorage.getItem('formData');
    if (savedData) {
      this.userData = JSON.parse(savedData);
    }
  }
}