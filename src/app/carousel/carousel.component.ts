import { Component, Input } from '@angular/core';
import { PropertyCardData } from '../property-card/property-card.component';

@Component({
  selector: 'app-carousel',
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.css']
})
export class CarouselComponent {
  @Input() properties: PropertyCardData[] = [];
  currentSlide = 0;

  /**
   * Returns the maximum slide index based on groups of three properties.
   */
  get maxSlide(): number {
    return Math.max(Math.ceil(this.properties.length / 3) - 1, 0);
  }

  /**
   * Computes the subset of properties to show on the current slide.
   */
  get visibleProperties(): PropertyCardData[] {
    const start = this.currentSlide * 3;
    return this.properties.slice(start, start + 3);
  }

  prev(): void {
    if (this.currentSlide > 0) {
      this.currentSlide--;
    }
  }

  next(): void {
    if (this.currentSlide < this.maxSlide) {
      this.currentSlide++;
    }
  }
}