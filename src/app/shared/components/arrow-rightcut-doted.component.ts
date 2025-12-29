import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-arrow-rightcut-doted',
  standalone: true,
  imports: [], // Nie potrzebujesz nic importować, bo @for jest wbudowane
  template: `
    <svg width="100%" height="35" xmlns="http://www.w3.org/2000/svg" style="overflow: visible">
      
      <rect width="100%" height="35" [attr.fill]="color"
        style="clip-path: polygon(
          6px 17.5px,
          0px 5px,
          calc(48%) 5px,
          calc(48%) 30px,
          0px 30px
        );"
      />

      <svg x="50%" y="0" overflow="visible">
        
        @for (pos of dots; track pos) {
          <circle 
            [attr.cx]="pos" 
            cy="17.5" 
            r="5" 
            [attr.fill]="color" 
            [class]="'c-' + pos" 
          />
        }

        <circle cx="0" cy="17.5" r="15.5" [attr.fill]="color" />
        <circle cx="0" cy="17.5" r="11.5" fill="white" />
        <circle cx="0" cy="17.5" r="7.5" [attr.fill]="color" />
      </svg>
    </svg>
  `
})
export class ArrowRightcutDotedComponent {
  // Przyjmujemy tablicę pozycji z rodzica
  @Input() dots: number[] = [];
  
  // Opcjonalnie: kolor, żeby można było używać czerwonego, niebieskiego itd.
  @Input() color: string = '#e0141c'; 
}