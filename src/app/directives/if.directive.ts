import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({ selector: '[if]' })
export class IfDirective {
  constructor(private vcr: ViewContainerRef, private tpl: TemplateRef<any>) {}

  @Input() set if(condition: boolean) {
    this.vcr.clear();
    if (condition) {
      this.vcr.createEmbeddedView(this.tpl);
    }
  }
}
