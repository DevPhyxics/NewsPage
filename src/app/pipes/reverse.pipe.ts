import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverse',
  standalone: true
})
export class ReversePipe implements PipeTransform {

  transform<T>(value: T[]): T[] {
    if (!value) return [];

    return value.slice().reverse();
  }
}
