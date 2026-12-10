import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-list',
  styleUrl: './list.css',
  templateUrl: './list.html',
})
export class List {
  items: string[] = [];

  addItem(text: string): void {
    const trimmed = text.trim();
    if (trimmed) {
      this.items.push(trimmed);
    }
  }

  removeItem(index: number): void {
    this.items.splice(index, 1);
  }

}
