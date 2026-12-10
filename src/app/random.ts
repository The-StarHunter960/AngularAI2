import { Service } from '@angular/core';

@Service()
export class Random {
    public randomize(max: number): number {
        return Math.floor(Math.random()*max)+1;
    }
}
