import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService, Employee } from './employee';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],   
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {

  employees: Employee[] = [];

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        console.log('Employees loaded:', data); 
        this.employees = data;
      },
      error: (err) => {
        console.error('Error loading employees', err);
      }
    });
  }
}
