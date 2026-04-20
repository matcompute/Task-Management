import { Component, OnInit } from '@angular/core';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-list',
  template: `
    <div class="container">
      <h2>My Tasks</h2>
      <button (click)="toggleCreateForm()">{{ showForm ? 'Cancel' : 'New Task' }}</button>

      <div *ngIf="showForm" class="form">
        <input [(ngModel)]="newTask.title" placeholder="Task Title" />
        <textarea [(ngModel)]="newTask.description" placeholder="Description"></textarea>
        <button (click)="createTask()">Create</button>
      </div>

      <div class="filters">
        <button (click)="filterByStatus('pending')">Pending</button>
        <button (click)="filterByStatus('in_progress')">In Progress</button>
        <button (click)="filterByStatus('completed')">Completed</button>
        <button (click)="loadTasks()">All</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let task of tasks">
            <td>{{ task.title }}</td>
            <td>{{ task.status }}</td>
            <td>{{ task.priority }}</td>
            <td>
              <button (click)="updateStatus(task.id, 'completed')">Complete</button>
              <button (click)="deleteTask(task.id)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .container { padding: 20px; }
    .form { margin: 20px 0; padding: 15px; border: 1px solid #ddd; }
    input, textarea { width: 100%; padding: 8px; margin: 5px 0; }
    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
    th, td { padding: 10px; border: 1px solid #ddd; text-align: left; }
    button { padding: 8px 15px; margin: 5px; cursor: pointer; }
  `]
})
export class TaskListComponent implements OnInit {
  tasks: any[] = [];
  showForm = false;
  newTask = { title: '', description: '' };

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().then(res => {
      this.tasks = res.data;
    }).catch(err => console.error(err));
  }

  filterByStatus(status: string) {
    this.taskService.getTasksByStatus(status).then(res => {
      this.tasks = res.data;
    }).catch(err => console.error(err));
  }

  createTask() {
    this.taskService.createTask({ ...this.newTask, status: 'pending' }).then(() => {
      this.loadTasks();
      this.newTask = { title: '', description: '' };
      this.showForm = false;
    }).catch(err => console.error(err));
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id).then(() => this.loadTasks()).catch(err => console.error(err));
  }

  updateStatus(id: number, status: string) {
    this.taskService.updateTask(id, { status }).then(() => this.loadTasks()).catch(err => console.error(err));
  }

  toggleCreateForm() {
    this.showForm = !this.showForm;
  }
}
