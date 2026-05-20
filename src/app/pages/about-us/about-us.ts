import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <h1>About Our Company</h1>
    <p>We build highly optimized static sites using Angular Prerendering.</p>
  `
})
export class AboutUs implements OnInit {
  constructor(private title: Title, private meta: Meta) {}

  ngOnInit() {
    // this.title.setTitle('About Us - My SEO Website');
    // this.meta.updateTag({ name: 'description', content: 'Learn more about us on this prerendered about page.' });
  }
}
