import { Component } from '@angular/core';
import { RemoveSpacesPipe } from '../remove-spaces-pipe';
import { InputFormatDirective } from '../input-format';

@Component({
  selector: 'app-heroes',
  standalone: true,
  imports: [RemoveSpacesPipe, InputFormatDirective],
  templateUrl: './heroes.html',
  styleUrls: ['./heroes.css'],
})
export class HeroesComponent {
  heroes = [
    { id: 1, name: 'Mr. Nice' },
    { id: 2, name: 'Narco' },
    { id: 3, name: 'Bombasto' },
    { id: 4, name: 'Celeritas' },
    { id: 5, name: 'Magneta' },
    { id: 6, name: 'The-Flash' },
    { id: 7, name: 'Green-Lantern' },
  ];
}
