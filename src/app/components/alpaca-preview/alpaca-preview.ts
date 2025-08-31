import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-alpaca-preview',
  standalone: true,
  imports: [],
  templateUrl: './alpaca-preview.html',
  styleUrl: './alpaca-preview.css'
})
export class AlpacaPreview {
  @Input() selectedAccessory: string = '';
  @Input() selectedStyle: string = '';
}
