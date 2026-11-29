import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService, Application, Job } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({selector:'app-admin',standalone:true,imports:[CommonModule,FormsModule,RouterLink],templateUrl:'./admin.html'})
export class Admin implements OnInit {
  jobs:Job[]=[];applications:Application[]=[];loading=true;error='';message='';
  form:Partial<Job>={title:'',company:'',location:'',type:'Full-time',salary:'',category:'Engineering',description:'',requirements:[]};
  requirementText='';
  constructor(public auth:AuthService,private api:ApiService){}
  ngOnInit():void{if(!this.auth.isAdmin){this.loading=false;this.error='Admin access required. Sign in with an admin account.';return;}this.load();}
  load():void{this.loading=true;this.api.adminJobs().subscribe({next:j=>{this.jobs=j;this.loading=false;},error:e=>{this.error=e.error?.message||'Unable to load admin jobs.';this.loading=false;}});this.api.adminApplications().subscribe({next:a=>this.applications=a,error:()=>{} });}
  create():void{this.error='';this.message='';const data={...this.form,requirements:this.requirementText.split(',').map(s=>s.trim()).filter(Boolean)};this.api.createJob(data).subscribe({next:()=>{this.message='Job created successfully.';this.form={title:'',company:'',location:'',type:'Full-time',salary:'',category:'Engineering',description:'',requirements:[]};this.requirementText='';this.load();},error:e=>this.error=e.error?.message||'Could not create job.'});}
  remove(job:Job):void{if(!confirm(`Delete "${job.title}"?`))return;this.api.deleteJob(job._id).subscribe({next:()=>{this.message='Job deleted.';this.load();},error:e=>this.error=e.error?.message||'Could not delete job.'});}
  status(id:string,status:string):void{this.api.updateApplication(id,status).subscribe({next:()=>{this.message='Application status updated.';this.load();},error:e=>this.error=e.error?.message||'Could not update status.'});}
}
