import { Component, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { SeoService } from './services/seoservice';
import { SEO_DATA } from './services/metadata';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-seo-test');


  constructor(private router : Router, private _seoService : SeoService){
        this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {

        const url = event.urlAfterRedirects;        
        const seo = SEO_DATA[url];
        if (seo) {
          // this.pageH1 = seo.h1;
          this._seoService.updateSeo(seo);
        }
        
      });
  }
}
