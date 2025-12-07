
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent implements OnInit {

  tasks: any[] = [
    { assignedTo: 'User 1', status: 'Completed', dueDate: '2024-12-10', priority: 'Low', comment: 'This task is good' },
    { assignedTo: 'User 2', status: 'In Progress', dueDate: '2024-09-14', priority: 'High', comment: 'This task is good' },
    { assignedTo: 'User 3', status: 'Not Started', dueDate: '2024-08-18', priority: 'Low', comment: 'This task is good' },
    { assignedTo: 'User 4', status: 'In Progress', dueDate: '2024-06-12', priority: 'Normal', comment: 'This task is good' }
  ];

  searchText = '';
  currentPage = 1;
  pageSize = 20;
  pageSizes = [20, 30, 40, 50];
  pagedTasks: any[] = [];
  filteredTasks: any[] = [];

  showModal = false;
  isEditMode = false;
  activeTaskIndex: number | null = null;

  formData = {
    assignedTo: '',
    status: '',
    dueDate: '',
    priority: '',
    comment: ''
  };

  ngOnInit() {
    this.filteredTasks = [...this.tasks];
    this.updatePagination();
  }

  onSearchChange() {
    this.filteredTasks = this.tasks.filter(t =>
      t.assignedTo.toLowerCase().includes(this.searchText.toLowerCase()) ||
      t.status.toLowerCase().includes(this.searchText.toLowerCase())
    );
    this.currentPage = 1;
    this.updatePagination();
  }

  updatePagination() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.pagedTasks = this.filteredTasks.slice(start, end);
  }

  goToFirst() { this.currentPage = 1; this.updatePagination(); }
  goToPrev() { if (this.currentPage > 1) this.currentPage--; this.updatePagination(); }
  goToNext() {
    if (this.currentPage * this.pageSize < this.filteredTasks.length) {
      this.currentPage++;
    }
    this.updatePagination();
  }
  goToLast() {
    this.currentPage = Math.ceil(this.filteredTasks.length / this.pageSize);
    this.updatePagination();
  }

  toggleMenu(task: any) { task.showMenu = !task.showMenu; }

  // ADD NEW TASK
  
  addTask() {
    this.isEditMode = false;
    this.showModal = true;

    this.formData = {
      assignedTo: '',
      status: '',
      dueDate: '',
      priority: '',
      comment: ''
    };
  }

 
  // EDIT TASK 
  
  editTask(task: any, index: number) {

    const filteredIndex = this.filteredTasks.indexOf(task);
    const realIndex = this.tasks.indexOf(this.filteredTasks[filteredIndex]);

    if (realIndex === -1) return;

    this.isEditMode = true;
    this.showModal = true;
    this.activeTaskIndex = realIndex;

    this.formData = { ...task };
  }


  // DELETE TASK 
  
  deleteTask(task: any) {

    const filteredIndex = this.filteredTasks.indexOf(task);
    const realIndex = this.tasks.indexOf(this.filteredTasks[filteredIndex]);

    if (realIndex === -1) return;

    if (confirm("Are you sure you want to delete this task?")) {
      this.tasks.splice(realIndex, 1);
      this.onSearchChange(); 
    }
  }

  
  // SAVE FORM
  
  saveTask() {
    if (this.isEditMode && this.activeTaskIndex !== null) {
      this.tasks[this.activeTaskIndex] = { ...this.formData };
    } else {
      this.tasks.push({ ...this.formData });
    }

    this.showModal = false;
    this.onSearchChange();
  }

  closeModal() {
    this.showModal = false;
  }

  refresh() {
    this.ngOnInit();
  }
}
