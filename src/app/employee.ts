import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Employee {
  id: number;
  name: string;
  department: string;
  email: string;
}

@Injectable({
  providedIn: 'root'   
})
export class EmployeeService {

  private jsonUrl = 'employees.json';
 private employeesSubject = new BehaviorSubject<Employee[]>([]);
  constructor(private http: HttpClient) {}

  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.jsonUrl);
  }

  addEmployee(employee: Employee): void {
    const current = this.employeesSubject.value;
    this.employeesSubject.next([...current, employee]);
  }
}
