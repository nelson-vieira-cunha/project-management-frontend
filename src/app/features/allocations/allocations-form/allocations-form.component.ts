import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Allocation, AllocationsService } from '../services/allocations.service';

@Component({
  selector: 'app-allocation-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './allocations-form.component.html',
  styleUrls: ['./allocations-form.component.scss']
})
export class AllocationsFormComponent implements OnInit {

  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);

  isEditMode = false;
  allocationId: string | null = null;

  allocationForm = this.fb.group({
    developerId: ['', Validators.required],
    projectId: ['', Validators.required],
    startDate: [null, Validators.required],
    endDate: [null, Validators.required],
    allocationPercent: [
      100,
      [Validators.required, Validators.min(1), Validators.max(100)]
    ],
    notes: ['']
  });

  constructor(
    private service: AllocationsService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.allocationId = this.route.snapshot.paramMap.get('id');

    if (this.allocationId) {
      this.isEditMode = true;
      this.loadAllocation(this.allocationId);
    }
  }

  loadAllocation(id: string) {
    // 🔁 Simulação — substituir por chamada ao service
    const mock = {
      developerId: '1',
      projectId: '2',
      startDate: '2026-02-01',
      endDate: '2026-02-28',
      allocationPercent: 50,
      notes: 'Alocação parcial'
    };

    //  this.allocationForm.patchValue(mock);
  }

  save() {
  if (this.allocationForm.invalid) return;

  const form = this.allocationForm.value;

  const payload: Allocation = {
    developerId: Number(form.developerId),
    projectId: Number(form.projectId),
    startDate: form.startDate!,
    endDate: form.endDate!,
    allocationPercent: Number(form.allocationPercent),
    notes: form.notes ?? ''
  };

  this.service.create(payload).subscribe({
    next: () => this.router.navigate(['/allocations']),
    error: (err) => alert(err.error?.message)
  });
}


  cancel() {
    this.router.navigate(['/allocations']);
  }

  get f() {
    return this.allocationForm.controls;
  }
}
