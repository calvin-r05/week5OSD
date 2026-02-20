import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TestserviceService {

  fullName(firstname: string, lastname: string): string {
    return `${lastname}, ${firstname}`;
  }

  compute(num: number): number {
    if (num > 0) {
      return num;
    }
    return 0;
  }
}