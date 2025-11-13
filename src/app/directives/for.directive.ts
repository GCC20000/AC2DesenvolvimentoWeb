import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

export interface ForContext<T> {
  $implicit: T;
  index: number;
  count: number;
}

@Directive({ selector: '[for][forOf]' })
export class ForDirective<T> {
  constructor(private vcr: ViewContainerRef, private tpl: TemplateRef<ForContext<T>>) {}

  @Input() set forOf(collection: T[] | null | undefined) {
    this.vcr.clear();
    if (!collection || collection.length === 0) return;
    for (let i = 0; i < collection.length; i++) {
      const ctx: ForContext<T> = { $implicit: collection[i], index: i, count: collection.length };
      this.vcr.createEmbeddedView(this.tpl, ctx);
    }
  }
}
