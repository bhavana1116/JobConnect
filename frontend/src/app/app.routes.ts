import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Jobs } from './pages/jobs/jobs';
import { JobDetail } from './pages/job-detail/job-detail';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Applications } from './pages/applications/applications';
import { Admin } from './pages/admin/admin';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'jobs', component: Jobs },
  { path: 'jobs/:id', component: JobDetail },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'applications', component: Applications },
  { path: 'admin', component: Admin },
  { path: '**', redirectTo: '' }
];
