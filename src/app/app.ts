import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';   // ✅ REQUIRED
import { EmployeeService, Employee } from './employee';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule          // ✅ REQUIRED for ngModel
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {

  employees: Employee[] = [];

  newEmployee: Employee = {
    id: 0,
    name: '',
    department: '',
    email: ''
  };

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  registerEmployee(): void {
    const employeeToAdd: Employee = {
      ...this.newEmployee,
      id: this.employees.length + 1
    };

    this.employeeService.addEmployee(employeeToAdd);

    this.newEmployee = {
      id: 0,
      name: '',
      department: '',
      email: ''
    };
  }
}
