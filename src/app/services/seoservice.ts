import { Injectable } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root',
})
export class SeoService {

  constructor(
    private title: Title,
    private meta: Meta,
  ){ }
  

updateSeo(seoData: any) {

  this.title.setTitle(seoData.title);

  this.meta.updateTag({
    name: 'description',
    content: seoData.description
  });

  // Open Graph (important for casino SEO)
  this.meta.updateTag({
    property: 'og:title',
    content: seoData.title
  });

  this.meta.updateTag({
    property: 'og:description',
    content: seoData.description
  });

  // if (seoData.schema) {
  //   this.schemaService.loadSchema(seoData.schema);
  // }
  }
}
