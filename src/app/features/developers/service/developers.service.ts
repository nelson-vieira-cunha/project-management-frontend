import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Developer } from '../model/developer.model';


@Injectable({
  providedIn: 'root'
})
export class DevelopersService {

  private readonly API = 'http://localhost:8080/api/developers';

  constructor(private http: HttpClient) {}

  findAll(): Observable<Developer[]> {
    return this.http.get<Developer[]>(this.API);
  }

  findById(id: number): Observable<Developer> {
    return this.http.get<Developer>(`${this.API}/${id}`);
  }

  create(developer: Developer): Observable<Developer> {
    return this.http.post<Developer>(this.API, developer);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }
}
