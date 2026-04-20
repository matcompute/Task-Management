import { Injectable } from '@angular/core';
import axios from 'axios';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private apiUrl = 'http://localhost:8000/api/tasks';

  constructor() {
    const token = localStorage.getItem('access_token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  }

  getTasks() {
    return axios.get(this.apiUrl);
  }

  getTasksByStatus(status: string) {
    return axios.get(`${this.apiUrl}/by_status/`, { params: { status } });
  }

  createTask(task: any) {
    return axios.post(this.apiUrl, task);
  }

  updateTask(id: number, task: any) {
    return axios.put(`${this.apiUrl}/${id}/`, task);
  }

  deleteTask(id: number) {
    return axios.delete(`${this.apiUrl}/${id}/`);
  }

  getMyTasks() {
    return axios.get(`${this.apiUrl}/my_tasks/`);
  }
}
