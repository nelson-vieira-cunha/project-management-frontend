import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';

interface Developer {
  id: number;
  nome: string;
  email: string;
  senioridade: string;
  percentualAlocado: number;
  status: string;
}

@Component({
  selector: 'app-developer-list',
  standalone: true,
  templateUrl: './developer-list.component.html',
  styleUrls: ['./developer-list.component.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressBarModule,
    MatChipsModule
  ]
})
export class DeveloperListComponent implements OnInit {

  private fb = inject(FormBuilder);
  private router = inject(Router);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  columns: string[] = [
    'nome',
    'email',
    'senioridade',
    'disponibilidade',
    'status',
    'acoes'
  ];

  filterForm = this.fb.group({
    nome: [''],
    senioridade: ['']
  });

  data: Developer[] = [
    {
      id: 1,
      nome: 'Ana Silva',
      email: 'ana@email.com',
      senioridade: 'SENIOR',
      percentualAlocado: 40,
      status: 'DISPONIVEL'
    },
    {
      id: 2,
      nome: 'Carlos Souza',
      email: 'carlos@email.com',
      senioridade: 'PLENO',
      percentualAlocado: 80,
      status: 'ALOCADO'
    }
  ];

  ngOnInit(): void {}

  aplicarFiltro() {
    console.log(this.filterForm.value);
  }

  novo() {
    this.router.navigate(['/developers/new']);
  }

  editar(id: number) {
    this.router.navigate(['/developers', id, 'edit']);
  }

  getStatusColor(status: string) {
    switch (status) {
      case 'DISPONIVEL':
        return 'primary';
      case 'ALOCADO':
        return 'accent';
      default:
        return undefined;
    }
  }

  getDisponibilidade(percentual: number): number {
    return 100 - percentual;
  }
}
