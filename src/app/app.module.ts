import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component'; // tu root component
import { FormsModule } from '@angular/forms';


@NgModule({
  imports: [BrowserModule, FormsModule], // no declarar AppComponent aquí, es standalone
  bootstrap: [AppComponent] // solo bootstrap
})
export class AppModule {}