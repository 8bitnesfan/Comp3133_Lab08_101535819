import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-hero-item',
  templateUrl: './hero-item.html',
  styleUrls: ['./hero-item.css'],
})
export class HeroItem {
  @Input() hero!: { id: number; name: string };
}
