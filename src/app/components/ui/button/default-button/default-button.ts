import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'ui-button',
  imports: [NgClass],
  templateUrl: './default-button.html',
  styleUrl: './default-button.css'
})
export class DefaultButton {
  @Input() active: boolean = false;
  @Input() className: string = '';
  @Input() variant: "outline-blue" | "default" = 'default';
  @Output() onClick = new EventEmitter<void>();

  handleClick() {
    this.onClick.emit();
  }
}
