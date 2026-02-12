import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';

@Component({
  selector: 'count-selector',
  templateUrl: './count-selector.component.html',
  styleUrls: ['./count-selector.component.scss']
})
export class CountSelectorComponent implements OnInit {

  @Input() count: number = 1;
  @Output() onCountChange: EventEmitter<number> = new EventEmitter<number>();

  constructor() {
  }

  ngOnInit(): void {
  }

  countChanged(value: number): void {
    this.count = value;
    this.onCountChange.emit(value);
  }

  decreaseCount(): void {
    if (this.count > 1) {
      this.count--;
      this.countChanged(this.count);
    }
  }

  increaseCount(): void {
    this.count++;
    this.countChanged(this.count);
    //Ограничения по количесву товаров можно использовать в этой функции
  }

}
