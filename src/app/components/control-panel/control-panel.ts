import { KeyValuePipe } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { DefaultButton } from "../ui/button/default-button/default-button";

@Component({
  selector: 'control-panel',
  standalone: true,
  imports: [DefaultButton, KeyValuePipe],
  templateUrl: './control-panel.html',
  styleUrl: './control-panel.css'
})
export class ControlPanel implements OnInit {
  @Input() data: Record<string, string[]> = {};
  @Output() onClickItem = new EventEmitter<string>();
  @Input() selectedAccessory: string = '';
  handleClickItem(item: string) {
    this.onClickItem.emit(item);
  }
 
  ngOnInit(){
   console.log(this.selectedAccessory)
  }
}
