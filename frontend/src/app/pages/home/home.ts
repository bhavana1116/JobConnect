import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService, Job } from '../../services/api.service';

@Component({ selector:'app-home', standalone:true, imports:[CommonModule,FormsModule,RouterLink], templateUrl:'./home.html' })
export class Home implements OnInit {
  jobs: Job[] = [];
  searchText = '';
  loading = true;
  constructor(private api: ApiService, private router: Router) {}
  ngOnInit(): void {
    this.api.jobs().subscribe({next:j=>{this.jobs=j.slice(0,6);this.loading=false;},error:()=>this.loading=false});
  }
  goSearch(): void {
    this.router.navigate(['/jobs'], { queryParams: this.searchText.trim() ? { search: this.searchText.trim() } : {} });
  }
}
