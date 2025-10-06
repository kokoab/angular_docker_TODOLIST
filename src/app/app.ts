import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [CommonModule],
})
export class App {
  componentTitle = 'My To Do List';

  // start empty
  allItems: { description: string; done: boolean }[] = [];

  addItem(description: string) {
    const trimmed = description.trim();
    if (!trimmed) return;

    this.allItems.unshift({
      description: trimmed,
      done: false,
    });
  }

  deleteItem(itemToDelete: { description: string; done: boolean }) {
    this.allItems = this.allItems.filter(item => item !== itemToDelete);
  }

  get toDoItems() {
    return this.allItems.filter(item => !item.done);
  }

  get completedItems() {
    return this.allItems.filter(item => item.done);
  }

  toggleItem(item: { description: string; done: boolean }) {
    item.done = !item.done;
  }
}
