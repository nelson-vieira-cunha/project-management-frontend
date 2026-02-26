import { Component, computed, OnChanges, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatChipsModule } from '@angular/material/chips';
import { MatListModule } from '@angular/material/list';
import { DevelopersService } from '../developers/service/developers.service';
import { AllocationsService } from '../allocations/services/allocations.service';
import {  ProjectService } from '../projects/service/project.service';
import { Project } from '../projects/model/projects.model';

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
export class DashboardComponent implements OnInit, OnChanges {

  totalDevs !: number;
  alocacoesAtivas !: number;
  totalProjetos!: number;
  projetosAtivos: Project[] = [];
  devsDisponiveis: number = 0;
  devsSobrecarregados: number = 0;

  constructor(
    public developerService: DevelopersService,
    public allocationService: AllocationsService,
    public projectService: ProjectService
  ) {

  }

  ngOnInit(): void {
    this.listDeveloperts();
    this.listAllocations();
    this.listProjects();
  }

  listDeveloperts() {
    this.developerService.findAll().subscribe(response => {
      this.totalDevs = response.length;

    })
  }

  listAllocations() {
    this.allocationService.getAll().subscribe(response => {
      this.alocacoesAtivas = response.length;


    })
  }

  listProjects() {


    this.projectService.findAll().subscribe(response => {
      this.totalProjetos = response.length;
      response.forEach(element => {

        const now = Date.now();
        const end = new Date(element.endDate).getTime();
        if (end > now) {
          this.projetosAtivos.push(element);
        }
      });

    })
  }

  ngOnChanges () {
   this.percentualDisponibilidade();
  }

   percentualDisponibilidade() {
    return Math.round((this.devsDisponiveis / this.totalDevs) * 100)

  }

}

