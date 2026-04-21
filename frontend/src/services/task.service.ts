import { Injectable } from '@angular/core';
import axios from 'axios';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  assigned_to: number | null;
  assigned_to_name?: string;
  created_by: number;
  created_by_name?: string;
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserOption {
  id: number;
  username: string;
  display_name: string;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private apiUrl = 'http://localhost:8000/api';

  constructor() {
    axios.interceptors.request.use((config) => {
      const token = localStorage.getItem('access_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          localStorage.removeItem('task_user');
        }
        return Promise.reject(error);
      }
    );

    const token = localStorage.getItem('access_token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  }

  getTasks(filters: any = {}) {
    return axios.get<Task[]>(`${this.apiUrl}/tasks/`, { params: filters });
  }

  getTasksByStatus(status: string) {
    return this.getTasks({ status });
  }

  createTask(task: any) {
    return axios.post<Task>(`${this.apiUrl}/tasks/`, this.normalizePayload(task));
  }

  updateTask(id: number, task: any) {
    return axios.patch<Task>(`${this.apiUrl}/tasks/${id}/`, this.normalizePayload(task));
  }

  deleteTask(id: number) {
    return axios.delete(`${this.apiUrl}/tasks/${id}/`);
  }

  getMyTasks() {
    return axios.get<Task[]>(`${this.apiUrl}/tasks/my_tasks/`);
  }

  getUsers() {
    return axios.get<UserOption[]>(`${this.apiUrl}/users/`);
  }

  private normalizePayload(task: any) {
    return {
      ...task,
      assigned_to: task.assigned_to ? Number(task.assigned_to) : null,
      due_date: task.due_date || null
    };
  }
}
