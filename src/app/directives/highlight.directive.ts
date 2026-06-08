import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective implements OnInit {

  @Input() appHighlight: number = 0;

  constructor(private elementRef: ElementRef) { }

  ngOnInit(): void {
    if (this.appHighlight > 2000) {
      this.elementRef.nativeElement.style.backgroundColor = 'lightgoldenrodyellow';
    }
  }
}