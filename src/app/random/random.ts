import { Component, Input, inject } from '@angular/core';
import { Random as RandomService } from '../random';

@Component({
  imports: [],
  selector: 'app-random',
  styleUrl: './random.css',
  templateUrl: './random.html',
})

export class Random {
  @Input() max: number = 20;
  currentNumber: number = 0;

  private randomService = inject(RandomService);

  generate(): void {
    this.currentNumber = this.randomService.randomize(this.max);
  }

  isLowerOrEqual(): boolean {
    return this.currentNumber <= 0.5 * this.max;
  }
}
