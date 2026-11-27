import { Component } from '@angular/core';
import { CakeComponent } from '../cake.component';
import { CakeInformation } from '../cakeinformation';
import { NgFor } from '@angular/common';
import { WebServices } from '../webservices';
import { ProductMenuComponent } from '../productmenu.component';
import { InstagramFeedComponent } from './instagram-feed.component';

@Component({
  selector: 'homemenu',
  imports: [
    CakeComponent,
    ProductMenuComponent,
    NgFor,
    InstagramFeedComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  constructor(private ws: WebServices) {};

  data!: CakeInformation[];

  ngOnInit(){
    this.ws.get_cakes().subscribe(
      data => this.data = data
    );
  }
}