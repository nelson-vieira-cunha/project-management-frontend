import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { HttpClient } from '@angular/common/http';

export interface Project {
  id: number;
  name: string;
  client: string;
  status: 'PLANNING' | 'ACTIVE' | 'ON_HOLD' | 'COMPLETED';
  startDate: string;
  endDate?: string;
}

@Component({
  selector: 'app-projects-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatCardModule
  ],
  templateUrl: './projects-list.component.html',
  styleUrls: ['./projects-list.component.scss']
})
export class ProjectsListComponent implements AfterViewInit {

  displayedColumns: string[] = [
    'name',
    'client',
    'status',
    'startDate',
    'actions'
  ];

  private api = 'http://localhost:8080/api/projects';


  dataSource = new MatTableDataSource<Project>([
  ]);

  statusFilter = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

 
  constructor(
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.http.get<Project[]>(this.api).subscribe({
      next: data => {
        this.dataSource.data = data;
      },
      error: err => {
        console.error('Erro ao carregar projetos:', err);
      }
    });
  }



  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

    this.dataSource.filterPredicate = (data, filter) => {
      const lower = filter.trim().toLowerCase();
      return (
        data.name.toLowerCase().includes(lower) ||
        data.client.toLowerCase().includes(lower) ||
        data.status.toLowerCase().includes(lower)
      );
    };
  }

  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }

  filterByStatus() {
    if (!this.statusFilter) {
      this.dataSource.filter = '';
      return;
    }
    this.dataSource.filter = this.statusFilter.trim().toLowerCase();
  }

  createProject() {
    this.router.navigate(['/projects/new']);
  }

  editProject(id: number) {
    this.router.navigate(['/projects', id, 'edit']);
  }
}
