import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'calcularStock',
})
export class CalcularStockPipe implements PipeTransform {
  transform(item: any[]): number {
    let stock = 0;

    if (item.length === 0) {
      return 0;
    }

    item.forEach((element) => {
      stock += element.stock;
    });

    return stock;
  }
}
