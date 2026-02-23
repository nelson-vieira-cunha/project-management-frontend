import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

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
  private router = inject(Router);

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
    if (this.allocationForm.invalid) {
      this.allocationForm.markAllAsTouched();
      return;
    }

    const formValue = this.allocationForm.value;

    // 🔁 Aqui entra chamada HTTP
    console.log('Saving allocation:', formValue);

    this.router.navigate(['/allocations']);
  }

  cancel() {
    this.router.navigate(['/allocations']);
  }

  get f() {
    return this.allocationForm.controls;
  }
}
