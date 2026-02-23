import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Allocation {
  id: number;
  developer: string;
  project: string;
  startDate: string;
  endDate: string;
  percent: number;
  status: 'ACTIVE' | 'FINISHED' | 'OVERALLOCATED';
}

@Component({
  selector: 'app-allocation-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './allocations-list.component.html',
  styleUrls: ['./allocations-list.component.scss']
})
export class AllocationsListComponent implements OnInit {

  search = '';

  allocations: Allocation[] = [];

  ngOnInit(): void {
    // 🔁 Mock temporário — substituir por service
    this.allocations = [
      {
        id: 1,
        developer: 'Nelson Lima',
        project: 'AllocManager Core',
        startDate: '01/02/2026',
        endDate: '28/02/2026',
        percent: 50,
        status: 'ACTIVE'
      },
      {
        id: 2,
        developer: 'Ana Silva',
        project: 'Dashboard UX',
        startDate: '01/01/2026',
        endDate: '31/01/2026',
        percent: 120,
        status: 'OVERALLOCATED'
      }
    ];
  }

  get filteredAllocations(): Allocation[] {
    return this.allocations.filter(a =>
      a.developer.toLowerCase().includes(this.search.toLowerCase()) ||
      a.project.toLowerCase().includes(this.search.toLowerCase())
    );
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'ACTIVE': return 'Ativo';
      case 'FINISHED': return 'Finalizado';
      case 'OVERALLOCATED': return 'Sobrecarregado';
      default: return status;
    }
  }
}
