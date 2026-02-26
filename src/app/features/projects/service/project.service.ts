import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Project } from '../model/projects.model';




@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private API = 'http://localhost:8080/api/projects';

  constructor(private http: HttpClient) {}

  findAll(): Observable<Project[]> {
    return this.http.get<Project[]>(this.API);
  }

  findById(id: number): Observable<Project> {
    return this.http.get<Project>(`${this.API}/${id}`);
  }

  create(Project: Project): Observable<Project> {
    return this.http.post<Project>(this.API, Project);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }
}
