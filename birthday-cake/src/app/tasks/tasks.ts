import { Component } from '@angular/core';
import { Task as TaskModel } from '../task';
import { Task } from '../task/task';

@Component({
  selector: 'app-tasks',
  imports: [Task],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  tasks: TaskModel[] = [
    {
      title: 'Visiting the family',
      description: 'Summer vacation',
      date: '2019-08-03',
      time: '7:18',
      priority_level: 'low',
      category: 'spare time',
      progress_level: 'complete',
    },
    {
      title: 'Science homework',
      description: 'First task homework',
      date: '2019-09-12',
      time: '1:27',
      priority_level: 'high',
      category: 'homework',
      progress_level: 'Not Started',
    },
  ];
}