import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Allocation {
  id?: number;
  developerId: number;
  projectId: number;
  startDate: string;
  endDate: string;
  allocationPercent: number;
  notes?: string;
}

@Injectable({ providedIn: 'root' })
export class AllocationsService {

  private api = 'http://localhost:8080/api/allocations';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Allocation[]> {
    return this.http.get<Allocation[]>(this.api);
  }

  create(allocation: Allocation): Observable<Allocation> {
    return this.http.post<Allocation>(this.api, allocation);
  }
}
