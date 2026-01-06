import {
  Component,
  ContentChild,
  ContentChildren,
  ElementRef,
  QueryList,
  AfterContentInit,
} from '@angular/core';

@Component({
  selector: 'child',
  standalone: true,
  templateUrl: './child.component.html',
})
export class ChildComponent implements AfterContentInit {
  // Access first paragraph projected by parent(single element)
  @ContentChild('singleItem') parentItem!: ElementRef;

  // Access all paragraphs projected by parent
  // descendants: true tells Angular-  “Look for all matching template refs inside any nested elements projected into this component.”

  @ContentChildren('multipleItems', { descendants: true })
  parentListItems!: QueryList<ElementRef>;

  ngAfterContentInit() {
    this.parentItem.nativeElement.style.color = 'green';
    this.parentListItems.forEach((item) => {
      item.nativeElement.style.color = 'blue';
    });
  }
}
