import {Component, Input, OnInit} from '@angular/core';

@Component({
  selector: 'count-display',
  templateUrl: './count-display.component.html',
  styleUrls: ['./count-display.component.scss']
})
export class CountDisplayComponent implements OnInit {
  @Input() count: number = 0;

  constructor() {
  }

  ngOnInit(): void {
  }

}
