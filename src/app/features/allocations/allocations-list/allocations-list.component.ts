import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Allocation, AllocationsService } from '../services/allocations.service';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-allocation-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './allocations-list.component.html',
  styleUrls: ['./allocations-list.component.scss']
})
export class AllocationListComponent implements OnInit {

  search = '';
  allocations: Allocation[] = [];
  loading = false;
  errorMessage = '';

  constructor(private service: AllocationsService) {}

  ngOnInit(): void {
    this.loadAllocations();
  }

  loadAllocations(): void {
    this.loading = true;
    this.service.getAll().subscribe({
      next: (data) => {
        this.allocations = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Erro ao carregar alocações.';
        this.loading = false;
      }
    });
  }

  get filteredAllocations(): Allocation[] {
    return this.allocations.filter(a =>
      (a.developerId?.toString().includes(this.search)) ||
      (a.projectId?.toString().includes(this.search))
    );
  }

  getStatus(allocation: Allocation): string {
    const today = new Date();
    const end = new Date(allocation.endDate);

    if (allocation.allocationPercent > 100) return 'OVERALLOCATED';
    if (end < today) return 'FINISHED';
    return 'ACTIVE';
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
