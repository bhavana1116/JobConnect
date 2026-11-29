import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService, Job } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({selector:'app-job-detail',standalone:true,imports:[CommonModule,RouterLink],templateUrl:'./job-detail.html'})
export class JobDetail implements OnInit {
  job:Job|null=null; loading=true; message=''; error='';
  constructor(private route:ActivatedRoute,private api:ApiService,public auth:AuthService){}
  ngOnInit():void{const id=this.route.snapshot.paramMap.get('id');if(!id){this.loading=false;return;}this.api.job(id).subscribe({next:j=>{this.job=j;this.loading=false;},error:e=>{this.error=e.error?.message||'Job not found';this.loading=false;}});}
  apply():void{if(!this.job)return;if(!this.auth.isLoggedIn){this.error='Please log in before applying.';return;}this.api.apply(this.job._id).subscribe({next:()=>{this.message='Application submitted successfully!';this.error='';},error:e=>this.error=e.error?.message||'Could not submit application.'});}
}
