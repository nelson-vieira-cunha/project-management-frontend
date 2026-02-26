import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatIconModule } from '@angular/material/icon';
import { MatNativeDateModule } from '@angular/material/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule
  ],
  templateUrl: './projects-form.component.html',
  styleUrls: ['./projects-form.component.scss']
})
export class ProjectFormComponent implements OnInit {

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
   private http = inject(HttpClient);

  projectId?: number;

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    client: ['', Validators.required],
    description: [''],
    status: ['PLANNING', Validators.required],
   startDate: this.fb.control<Date | null>(null, {
    validators: [Validators.required]
  }),
  endDate: this.fb.control<Date | null>(null)
  });

  ngOnInit(): void {
    this.projectId = Number(this.route.snapshot.paramMap.get('id'));

    if (this.projectId) {
      // 🔥 Aqui futuramente buscar do backend
      console.log('Modo edição para ID:', this.projectId);

      // Mock para edição
      this.form.patchValue({
        name: 'Projeto Exemplo',
        client: 'Cliente XP',
        status: 'ACTIVE',
        startDate: new Date('2025-01-01'),
        endDate: new Date('2025-06-01')
      });
    }
  }

 save(): void {

  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  const payload = this.form.value;

  if (this.projectId) {

    // UPDATE
    this.http.put(
      `http://localhost:8080/api/projects/${this.projectId}`,
      payload
    ).subscribe({
      next: () => {
        console.log('Projeto atualizado com sucesso');
        this.router.navigate(['/projects']);
      },
      error: err => {
        console.error('Erro ao atualizar projeto:', err);
      }
    });

  } else {

    // CREATE
    this.http.post(
      'http://localhost:8080/api/projects',
      payload
    ).subscribe({
      next: () => {
        console.log('Projeto criado com sucesso');
        this.router.navigate(['/projects']);
      },
      error: err => {
        console.error('Erro ao criar projeto:', err);
      }
    });

  }
}
  cancel(): void {
    this.router.navigate(['/projects']);
  }
}
