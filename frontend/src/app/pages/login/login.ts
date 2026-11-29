import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({selector:'app-login',standalone:true,imports:[CommonModule,FormsModule,RouterLink],templateUrl:'./login.html'})
export class Login {
  email='';password='';error='';loading=false;
  constructor(private api:ApiService,private auth:AuthService,private router:Router){}
  submit():void{this.error='';this.loading=true;this.api.login(this.email,this.password).subscribe({next:r=>{this.auth.save(r.token,r.user);this.router.navigateByUrl(r.user.role==='admin'?'/admin':'/applications');},error:e=>{this.error=e.error?.message||'Login failed. Check your details and backend.';this.loading=false;},complete:()=>this.loading=false});}
}
