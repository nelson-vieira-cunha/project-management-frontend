import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';

export interface AllocationHistory {
  id: number;
  developer: string;
  project: string;
  startDate: string;
  endDate: string;
  percentage: number;
  conflict: boolean;
}

@Component({
  selector: 'app-allocation-history',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
    ReactiveFormsModule
  ],
  templateUrl: './allocation-history.component.html',
  styleUrls: ['./allocation-history.component.scss']
})
export class AllocationHistoryComponent implements AfterViewInit {

  displayedColumns: string[] = [
    'developer',
    'project',
    'period',
    'percentage',
    'conflict'
  ];

  dataSource = new MatTableDataSource<AllocationHistory>([
    {
      id: 1,
      developer: 'Nelson Lima',
      project: 'AllocManager Core',
      startDate: '2025-01-01',
      endDate: '2025-03-30',
      percentage: 50,
      conflict: false
    },
    {
      id: 2,
      developer: 'Carlos Silva',
      project: 'Portal Financeiro',
      startDate: '2025-02-01',
      endDate: '2025-05-01',
      percentage: 80,
      conflict: true
    }
  ]);

  filterForm = new FormBuilder().group({
    developer: [''],
    project: [''],
    startDate: [null],
    endDate: [null]
  });

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

    this.dataSource.filterPredicate = (data, filter) => {
      const search = filter.toLowerCase();
      return (
        data.developer.toLowerCase().includes(search) ||
        data.project.toLowerCase().includes(search)
      );
    };
  }

  applyTextFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }

  applyAdvancedFilter() {
    const { developer, project } = this.filterForm.value;

    this.dataSource.filterPredicate = (data) => {
      return (
        (!developer || data.developer.toLowerCase().includes(developer.toLowerCase())) &&
        (!project || data.project.toLowerCase().includes(project.toLowerCase()))
      );
    };

    this.dataSource.filter = Math.random().toString();
  }
}
