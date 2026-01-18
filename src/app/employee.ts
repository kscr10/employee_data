import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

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

  constructor(private http: HttpClient) {}

  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.jsonUrl);
  }
}
