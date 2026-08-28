import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

import { AddproductComponent } from './components/addproduct-component/addproduct-component';
import { ShowproductsComponent } from './components/showproducts-component/showproducts-component';
import { ProductdetailsComponent } from './components/productdetails-component/productdetails-component';

import { AddcategoryComponent } from './components/addcategory-component/addcategory-component';
import { ShowcategoriesComponent } from './components/showcategories-component/showcategories-component';
import { CategorydetailsComponent } from './components/categorydetails-component/categorydetails-component';

import { AddsellerComponent } from './components/addseller-component/addseller-component';
import { ShowsellersComponent } from './components/showsellers-component/showsellers-component';
import { SellerdetailsComponent } from './components/sellerdetails-component/sellerdetails-component';

@NgModule({
  declarations: [
    App,

    AddproductComponent,
    ShowproductsComponent,
    ProductdetailsComponent,

    AddcategoryComponent,
    ShowcategoriesComponent,
    CategorydetailsComponent,

    AddsellerComponent,
    ShowsellersComponent,
    SellerdetailsComponent
  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],

  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient()
  ],

  bootstrap: [App]
})
export class AppModule {
}