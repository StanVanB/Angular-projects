import { Component, Input } from '@angular/core';
import { Task as TaskModel } from '../task';

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input() task!: TaskModel;
}