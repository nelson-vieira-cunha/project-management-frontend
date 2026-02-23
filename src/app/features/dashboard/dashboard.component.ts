import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatChipsModule } from '@angular/material/chips';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatGridListModule,
    MatChipsModule,
    MatListModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {

  // Signals simulando dados do backend
  totalProjetos = signal(12);
  projetosAtivos = signal(8);
  totalDevs = signal(25);
  devsDisponiveis = signal(6);
  devsSobrecarregados = signal(3);
  alocacoesAtivas = signal(18);

  percentualDisponibilidade = computed(() =>
    Math.round((this.devsDisponiveis() / this.totalDevs()) * 100)
  );

}
