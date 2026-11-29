import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  category: string;
  description: string;
  requirements: string[];
  createdAt?: string;
}

export interface Application {
  _id: string;
  job: Job;
  status: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1')
    ? 'https://jobconnect-1odl.onrender.com/api'
    : 'http://localhost:5000/api';
  constructor(private http: HttpClient) {}

  jobs(search = '', category = ''): Observable<Job[]> {
    let params = new HttpParams();
    if (search) params = params.set('search', search);
    if (category && category !== 'All') params = params.set('category', category);
    return this.http.get<Job[]>(`${this.base}/jobs`, { params });
  }
  job(id: string): Observable<Job> { return this.http.get<Job>(`${this.base}/jobs/${id}`); }
  login(email: string, password: string): Observable<{token:string; user:{name:string;email:string;role:string}}> {
    return this.http.post<{token:string; user:{name:string;email:string;role:string}}>(`${this.base}/auth/login`, {email,password});
  }
  register(name: string, email: string, password: string): Observable<{token:string; user:{name:string;email:string;role:string}}> {
    return this.http.post<{token:string; user:{name:string;email:string;role:string}}>(`${this.base}/auth/register`, {name,email,password});
  }
  apply(jobId: string): Observable<Application> {
    return this.http.post<Application>(`${this.base}/applications`, {jobId}, {headers:this.authHeaders()});
  }
  myApplications(): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.base}/applications/mine`, {headers:this.authHeaders()});
  }
  adminJobs(): Observable<Job[]> { return this.http.get<Job[]>(`${this.base}/admin/jobs`, {headers:this.authHeaders()}); }
  createJob(data: Partial<Job>): Observable<Job> { return this.http.post<Job>(`${this.base}/admin/jobs`, data, {headers:this.authHeaders()}); }
  deleteJob(id: string): Observable<{message:string}> { return this.http.delete<{message:string}>(`${this.base}/admin/jobs/${id}`, {headers:this.authHeaders()}); }
  adminApplications(): Observable<Application[]> { return this.http.get<Application[]>(`${this.base}/admin/applications`, {headers:this.authHeaders()}); }
  updateApplication(id: string, status: string): Observable<Application> { return this.http.patch<Application>(`${this.base}/admin/applications/${id}`, {status}, {headers:this.authHeaders()}); }

  private authHeaders(): Record<string,string> {
    const token = localStorage.getItem('jc_token');
    return token ? {Authorization:`Bearer ${token}`} : {};
  }
}
