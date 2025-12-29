import { Component, Input } from '@angular/core'; // Dodano Input
import { MatIconRegistry, MatIcon } from "@angular/material/icon";
import { DomSanitizer } from "@angular/platform-browser";
import { NgStyle } from "@angular/common";
import { ArrowRightcutDotedComponent } from "../shared/components/arrow-rightcut-doted.component"; // NgFor niepotrzebny jeśli używasz @for
import { ArrowRightcutBlueDotedBothComponent } from '../shared/components/arrow-rightcut-blue-doted-both.component';

@Component({
  selector: 'app-stations',
  standalone: true,
  imports: [MatIcon, NgStyle, ArrowRightcutDotedComponent, ArrowRightcutBlueDotedBothComponent],
  templateUrl: './stations.component.html',
  styleUrl: './stations.component.scss'
})
export class StationsComponent {
  
  // Dzięki @Input rodzic może sterować wielkością: <app-stations fontSize="3rem">
  @Input() fontSize: string = '2rem';
  

  // --- GETTERY (Liczą się na bieżąco) ---

  get stationWidth(): string {
    return this.calculateWidth(1); // 1x szerokość
  }

  get followingStationWidth(): string {
    return this.calculateWidth(2); // 2x szerokość (jeśli taki był zamysł)
  }

  // --- KONSTRUKTOR ---
  constructor(
    private matIconRegistry: MatIconRegistry,
    private domSanitizer: DomSanitizer
  ) {
    this.registerIcons();
  }
  get DotsFromEdge(): number[] {
  // 1. Przeliczenie wielkości fontu na px
  const remValue = this.fontSize ? parseFloat(this.fontSize.toString().replace('rem', '')) : 2;
  const pxFontSize = remValue * 16;
  
  // 2. Połowa szerokości kontenera
  const halfContainerWidth = (3.5 * pxFontSize + 2) / 2;

  const positions: number[] = [];
  
  // 3. Konfiguracja
  const step = 21;          // Krok między kropkami
  const edgeMargin = 21;    // TWOJE WYMAGANIE: Start 21px od lewej krawędzi
  const safeLogoZone = 20;  // Stop przed logo

  // 4. Obliczamy pozycję pierwszej kropki (najbardziej na lewo)
  // Matematycznie: Odległość od środka = PołowaSzerokości - 21px
  let currentDistance = halfContainerWidth - edgeMargin+5;

  // 5. Pętla: Idziemy od krawędzi w stronę środka (zmniejszamy dystans)
  while (currentDistance > safeLogoZone) {
    positions.push(currentDistance); 
    currentDistance -= step;
  }

  return positions;
}
  // --- LOGIKA KROPEK (To o co pytałeś) ---
  get alignedDots(): number[] {
    // 1. Parsowanie fontu (bezpieczniejsze)
    const pxFontSize = this.getPxFromRem(this.fontSize);

    // 2. Połowa szerokości kontenera
    const halfContainerWidth = (3.5 * pxFontSize + 2)   ;
    console.log("Tu", halfContainerWidth);
    const positions: number[] = [];

    // 3. Konfiguracja
    const step = 21;
    const edgeMargin = 5;     // Stały margines od krawędzi
    const safeLogoZone = 30;  // Ochrona logo

    // 4. Pętla od krawędzi do środka
    let currentPos = halfContainerWidth - edgeMargin;

    while (currentPos > safeLogoZone) {
      positions.push(currentPos);
      currentPos -= step;
    }
    console.log(positions)
    return positions;
  }

  // --- METODY POMOCNICZE (Czysty kod) ---

  private getPxFromRem(remString: string): number {
    // parseFloat jest sprytny: "2rem" -> 2. Nie trzeba replace, ale nie szkodzi.
    return parseFloat(remString) * 16;
  }

  private calculateWidth(multiplier: number): string {
    const px = this.getPxFromRem(this.fontSize);
    const baseWidth = 3.5 * px + 2;
    return (baseWidth * multiplier) + 'px';
  }

  private registerIcons() {
    // Tablica z nazwami ikon, żeby nie kopiować kodu 6 razy
    const icons = [
      'arrow-full-blue',
      'arrow-full-blue-doted',
      'arrow-rightcut-blue-doted',
      'arrow-rightcut-blue-doted-both',
      'arrow-leftcut-grey-doted',
      'arrow-full-grey-doted'
    ];

    icons.forEach(iconName => {
      this.matIconRegistry.addSvgIcon(
        iconName,
        this.domSanitizer.bypassSecurityTrustResourceUrl(`assets/icons/${iconName}.svg`)
      );
    });
  }
}