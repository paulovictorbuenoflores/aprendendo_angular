import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CardComponent } from './card/card.component';
import { CardButtonComponent } from './card-button/card-button.component';
import { CardRoxoComponent } from './card-roxo/card-roxo.component';
import { CardsModuleModule } from './cards-module/cards-module.module';

@NgModule({
  declarations: [//Componentes devo declarar aqui
    AppComponent,
   CardComponent,
    CardButtonComponent,
   CardRoxoComponent
  ],
  imports: [//Quando quero ultilizar um modulo devo importar e quando quero usar  um compoent devo declarar
    BrowserModule,
CardsModuleModule,
    AppRoutingModule
  ],
  providers: [
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
