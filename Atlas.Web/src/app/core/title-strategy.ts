import { Injectable, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

/**
 * Applies the Atlas product name to every route title consistently, e.g. a
 * route titled "Users" becomes the document title "Users | Atlas". Routes only
 * need to declare their own page name.
 */
@Injectable({ providedIn: 'root' })
export class AtlasTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly productName = 'Atlas';

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const pageTitle = this.buildTitle(snapshot);
    this.title.setTitle(
      pageTitle ? `${pageTitle} | ${this.productName}` : this.productName,
    );
  }
}
