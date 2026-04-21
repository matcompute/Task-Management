import { Component, OnInit } from '@angular/core';
import { Task, TaskService, UserOption } from '../services/task.service';

@Component({
  selector: 'app-task-list',
  template: `
    <section class="workspace">
      <div class="toolbar">
        <div>
          <h2>Tasks</h2>
          <p>{{ tasks.length }} visible task{{ tasks.length === 1 ? '' : 's' }}</p>
        </div>
        <button type="button" class="primary" (click)="toggleCreateForm()">
          {{ showForm ? 'Cancel' : 'New Task' }}
        </button>
      </div>

      <form *ngIf="showForm" class="task-form" (ngSubmit)="createTask()">
        <label>
          Title
          <input name="title" [(ngModel)]="newTask.title" required placeholder="Prepare sprint demo">
        </label>

        <label>
          Description
          <textarea name="description" [(ngModel)]="newTask.description" placeholder="Notes, links, acceptance criteria"></textarea>
        </label>

        <div class="form-grid">
          <label>
            Priority
            <select name="priority" [(ngModel)]="newTask.priority">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>

          <label>
            Status
            <select name="status" [(ngModel)]="newTask.status">
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </label>

          <label>
            Assign To
            <select name="assigned_to" [(ngModel)]="newTask.assigned_to">
              <option [ngValue]="null">Unassigned</option>
              <option *ngFor="let user of users" [value]="user.id">{{ user.display_name || user.username }}</option>
            </select>
          </label>

          <label>
            Due Date
            <input name="due_date" type="datetime-local" [(ngModel)]="newTask.due_date">
          </label>
        </div>

        <button type="submit" class="primary" [disabled]="busy">{{ busy ? 'Saving...' : 'Create Task' }}</button>
      </form>

      <div class="filters">
        <input name="search" [(ngModel)]="filters.search" (keyup.enter)="loadTasks()" placeholder="Search tasks">
        <select name="statusFilter" [(ngModel)]="filters.status" (change)="loadTasks()">
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <select name="priorityFilter" [(ngModel)]="filters.priority" (change)="loadTasks()">
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="button" class="secondary" (click)="loadTasks()">Apply</button>
        <button type="button" class="ghost-dark" (click)="clearFilters()">Clear</button>
      </div>

      <p *ngIf="error" class="error">{{ error }}</p>

      <div *ngIf="loading" class="empty">Loading tasks...</div>
      <div *ngIf="!loading && tasks.length === 0" class="empty">No tasks found.</div>

      <div *ngIf="!loading && tasks.length > 0" class="task-grid">
        <article *ngFor="let task of tasks" class="task-card" [class.completed]="task.status === 'completed'">
          <div class="task-head">
            <div>
              <h3>{{ task.title }}</h3>
              <p>{{ task.description || 'No description' }}</p>
            </div>
            <span class="priority" [class.high]="task.priority === 'high'" [class.low]="task.priority === 'low'">
              {{ task.priority }}
            </span>
          </div>

          <div class="meta">
            <span>Status: {{ labelStatus(task.status) }}</span>
            <span>Assigned: {{ task.assigned_to_name || 'Unassigned' }}</span>
            <span *ngIf="task.due_date">Due: {{ task.due_date | date:'medium' }}</span>
          </div>

          <div class="actions">
            <button type="button" class="secondary" (click)="updateStatus(task.id, 'in_progress')" [disabled]="task.status === 'in_progress'">
              Start
            </button>
            <button type="button" class="secondary" (click)="updateStatus(task.id, 'completed')" [disabled]="task.status === 'completed'">
              Complete
            </button>
            <button type="button" class="danger" (click)="deleteTask(task.id)">
              Delete
            </button>
          </div>
        </article>
      </div>
    </section>
  `,
  styles: [`
    .workspace {
      padding: 26px 32px 48px;
    }

    .toolbar,
    .filters,
    .task-form,
    .task-card {
      background: #fff;
      border: 1px solid #dce4f0;
      border-radius: 8px;
      box-shadow: 0 8px 24px rgba(18, 35, 63, 0.08);
    }

    .toolbar {
      align-items: center;
      display: flex;
      justify-content: space-between;
      margin-bottom: 18px;
      padding: 20px;
    }

    h2,
    h3,
    p {
      margin: 0;
    }

    h2 {
      font-size: 26px;
    }

    .toolbar p,
    .task-head p,
    .meta {
      color: #5b6b84;
    }

    .task-form {
      display: grid;
      gap: 14px;
      margin-bottom: 18px;
      padding: 20px;
    }

    label {
      color: #33435f;
      display: grid;
      font-size: 14px;
      gap: 7px;
    }

    .form-grid,
    .filters {
      display: grid;
      gap: 12px;
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    .filters {
      align-items: end;
      grid-template-columns: minmax(180px, 2fr) repeat(2, minmax(140px, 1fr)) auto auto;
      margin-bottom: 18px;
      padding: 16px;
    }

    .primary,
    .secondary,
    .ghost-dark,
    .danger {
      cursor: pointer;
      font-weight: 700;
      padding: 10px 14px;
    }

    .primary {
      background: #2563eb;
      color: #fff;
    }

    .secondary {
      background: #e8f0ff;
      color: #174ea6;
    }

    .ghost-dark {
      background: #edf2f8;
      color: #33435f;
    }

    .danger {
      background: #fee2e2;
      color: #991b1b;
    }

    button:disabled {
      cursor: not-allowed;
      opacity: 0.55;
    }

    .task-grid {
      display: grid;
      gap: 16px;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    }

    .task-card {
      display: grid;
      gap: 18px;
      padding: 18px;
    }

    .task-card.completed {
      border-color: #bbf7d0;
    }

    .task-head {
      display: flex;
      gap: 12px;
      justify-content: space-between;
    }

    .priority {
      align-self: start;
      background: #fef3c7;
      border-radius: 999px;
      color: #92400e;
      font-size: 12px;
      font-weight: 700;
      padding: 5px 10px;
      text-transform: uppercase;
    }

    .priority.high {
      background: #fee2e2;
      color: #991b1b;
    }

    .priority.low {
      background: #dcfce7;
      color: #166534;
    }

    .meta {
      display: grid;
      font-size: 14px;
      gap: 5px;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .empty,
    .error {
      border-radius: 8px;
      margin-top: 18px;
      padding: 16px;
    }

    .empty {
      background: #fff;
      border: 1px dashed #b8c4d6;
      color: #5b6b84;
    }

    .error {
      background: #fee2e2;
      color: #991b1b;
    }

    @media (max-width: 820px) {
      .toolbar {
        align-items: stretch;
        gap: 14px;
        flex-direction: column;
      }

      .form-grid,
      .filters {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  users: UserOption[] = [];
  loading = false;
  busy = false;
  error = '';
  showForm = false;
  filters = {
    search: '',
    status: '',
    priority: ''
  };
  newTask = this.emptyTask();

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadUsers();
    this.loadTasks();
  }

  loadTasks() {
    this.loading = true;
    this.error = '';
    const filters = Object.fromEntries(
      Object.entries(this.filters).filter(([, value]) => Boolean(value))
    );

    this.taskService.getTasks(filters).then(res => {
      this.tasks = res.data;
    }).catch(err => {
      this.error = err.response?.data?.detail || 'Failed to load tasks';
    }).finally(() => {
      this.loading = false;
    });
  }

  loadUsers() {
    this.taskService.getUsers().then(res => {
      this.users = res.data;
    }).catch(() => {
      this.users = [];
    });
  }

  filterByStatus(status: string) {
    this.filters.status = status;
    this.loadTasks();
  }

  createTask() {
    this.busy = true;
    this.error = '';
    this.taskService.createTask(this.newTask).then(() => {
      this.loadTasks();
      this.newTask = this.emptyTask();
      this.showForm = false;
    }).catch(err => {
      this.error = err.response?.data?.title?.[0] || err.response?.data?.detail || 'Failed to create task';
    }).finally(() => {
      this.busy = false;
    });
  }

  deleteTask(id: number) {
    this.error = '';
    this.taskService.deleteTask(id).then(() => this.loadTasks()).catch(err => {
      this.error = err.response?.data?.detail || 'Failed to delete task';
    });
  }

  updateStatus(id: number, status: string) {
    this.error = '';
    this.taskService.updateTask(id, { status }).then(() => this.loadTasks()).catch(err => {
      this.error = err.response?.data?.detail || 'Failed to update task';
    });
  }

  toggleCreateForm() {
    this.showForm = !this.showForm;
  }

  clearFilters() {
    this.filters = {
      search: '',
      status: '',
      priority: ''
    };
    this.loadTasks();
  }

  labelStatus(status: string) {
    return status.replace('_', ' ');
  }

  private emptyTask() {
    return {
      title: '',
      description: '',
      status: 'pending',
      priority: 'medium',
      assigned_to: null as number | null,
      due_date: ''
    };
  }
}
