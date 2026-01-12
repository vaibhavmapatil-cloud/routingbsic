import { Component, OnInit } from '@angular/core';
import { products } from 'src/app/shared/const/data';
import { Ipro } from 'src/app/shared/models/int';

@Component({
  selector: 'app-products-dashboard',
  templateUrl: './products-dashboard.component.html',
  styleUrls: ['./products-dashboard.component.scss']
})
export class ProductsDashboardComponent implements OnInit {
product: Array<Ipro> = products
  constructor() { }

  ngOnInit(): void {
  }

}
