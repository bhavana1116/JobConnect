import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService, Job } from '../../services/api.service';

@Component({selector:'app-jobs',standalone:true,imports:[CommonModule,FormsModule,RouterLink],templateUrl:'./jobs.html'})
export class Jobs implements OnInit {
  jobs: Job[]=[]; search=''; category='All'; loading=true; error='';
  categories=['All','Engineering','Design','Marketing','Data Science','Business','Other'];
  constructor(private api:ApiService,private route:ActivatedRoute){}
  ngOnInit():void {
    this.route.queryParamMap.subscribe(params => {
      this.search = params.get('search') || '';
      this.load();
    });
  }
  load():void{this.loading=true;this.api.jobs(this.search,this.category).subscribe({next:j=>{this.jobs=j;this.loading=false;this.error='';},error:e=>{this.error=e.error?.message||'Could not load jobs. Start the backend and check MongoDB.';this.loading=false;}});}
}
