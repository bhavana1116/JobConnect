import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({selector:'app-register',standalone:true,imports:[CommonModule,FormsModule,RouterLink],templateUrl:'./register.html'})
export class Register {
  name='';email='';password='';error='';loading=false;
  constructor(private api:ApiService,private auth:AuthService,private router:Router){}
  submit():void{this.error='';this.loading=true;this.api.register(this.name,this.email,this.password).subscribe({next:r=>{this.auth.save(r.token,r.user);this.router.navigateByUrl('/applications');},error:e=>{this.error=e.error?.message||'Registration failed. Check the backend connection.';this.loading=false;},complete:()=>this.loading=false});}
}
