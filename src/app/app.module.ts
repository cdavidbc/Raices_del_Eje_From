import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { HomeComponent } from './home/home.component';
import { SearchBarComponent } from './search-bar/search-bar.component';
import { CarouselComponent } from './carousel/carousel.component';
import { PropertyCardComponent } from './property-card/property-card.component';
import { ExploreComponent } from './explore/explore.component';
import { SimulatorComponent } from './simulator/simulator.component';
import { HelpCenterComponent } from './help-center/help-center.component';
import { BlogComponent } from './blog/blog.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { PqrComponent } from './pqr/pqr.component';
import { CollaboratorComponent } from './collaborator/collaborator.component';
import { UploadPropertyComponent } from './collaborator/upload-property/upload-property.component';
import { DashboardComponent } from './collaborator/dashboard/dashboard.component';
import { CollabPropertiesComponent } from './collaborator/collab-properties/collab-properties.component';
import { ContactsComponent } from './collaborator/contacts/contacts.component';
import { MarketingComponent } from './collaborator/marketing/marketing.component';
import { PoliciesComponent } from './policies/policies.component';
import { BigDataComponent } from './big-data/big-data.component';



@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HomeComponent,
    SearchBarComponent,
    CarouselComponent,
    PropertyCardComponent,
    ExploreComponent,
    SimulatorComponent,
    HelpCenterComponent,
    BlogComponent,
    LoginComponent,
    RegisterComponent,
    PqrComponent,
    CollaboratorComponent,
    UploadPropertyComponent,
    DashboardComponent,
    CollabPropertiesComponent,
    ContactsComponent,
    MarketingComponent
    ,PoliciesComponent
    ,BigDataComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forRoot([
      { path: '', component: HomeComponent },
      { path: 'explorar', component: ExploreComponent },
      { path: 'simulador', component: SimulatorComponent },
      { path: 'ayuda', component: HelpCenterComponent },
      { path: 'blog', component: BlogComponent },
      { path: 'login', component: LoginComponent },
      { path: 'registro', component: RegisterComponent },
      { path: 'pqr', component: PqrComponent },
      { path: 'politicas', component: PoliciesComponent },
      { path: 'big-data', component: BigDataComponent },
      {
        path: 'colaborador',
        component: CollaboratorComponent,
        children: [
          { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
          { path: 'dashboard', component: DashboardComponent },
          { path: 'subir-propiedad', component: UploadPropertyComponent },
          { path: 'propiedades', component: CollabPropertiesComponent },
          { path: 'contactos', component: ContactsComponent },
          { path: 'marketing', component: MarketingComponent }
        ]
      },
      { path: '**', redirectTo: '' }
    ], { scrollPositionRestoration: 'enabled' })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }