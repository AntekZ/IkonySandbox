import { Component } from '@angular/core';
import { MatIconRegistry, MatIcon } from "@angular/material/icon";
import {DomSanitizer} from "@angular/platform-browser";
import { NgStyle } from "@angular/common";

@Component({
  selector: 'app-stations',
  standalone: true,
  imports: [MatIcon, NgStyle],
  templateUrl: './stations.component.html',
  styleUrl: './stations.component.scss'
})
export class StationsComponent {
  fontSize ='3rem';
  stationWidth=this.getCalculatedStationWidth(this.fontSize);
  followingStationWidth = this.getCalculatedFollowingStationWidth(this.fontSize);
  constructor(
    private matIconRegistry:MatIconRegistry,
    private domSanitizer: DomSanitizer){
     this.matIconRegistry.addSvgIcon(
      `arrow-full-blue`,
      this.domSanitizer.bypassSecurityTrustResourceUrl("assets/icons/arrow-full-blue.svg")
    );
    this.matIconRegistry.addSvgIcon(
      `arrow-full-blue-doted`,
      this.domSanitizer.bypassSecurityTrustResourceUrl("assets/icons/arrow-full-blue-doted.svg")
    );

    this.matIconRegistry.addSvgIcon(
      `arrow-rightcut-blue-doted`,
      this.domSanitizer.bypassSecurityTrustResourceUrl("assets/icons/arrow-rightcut-blue-doted.svg")
    );
    this.matIconRegistry.addSvgIcon(
      `arrow-rightcut-blue-doted-both`,
      this.domSanitizer.bypassSecurityTrustResourceUrl("assets/icons/arrow-rightcut-blue-doted-both.svg")
    );
  }

  getCalculatedStationWidth(fontSizeInRem:string) : string{
    var fontRemInNumber = parseFloat(fontSizeInRem.replace('rem',''));
    var factualFontSize = fontRemInNumber * 16;
    return String(3.5*factualFontSize+2)+'px';
  }
  getCalculatedFollowingStationWidth(fontSizeInRem:string) : string{
    var fontRemInNumber = parseFloat(fontSizeInRem.replace('rem',''));
    var factualFontSize = fontRemInNumber * 16;
    return String(2*(3.5*factualFontSize+2))+'px';
  }

}
