import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { EventListComponent } from './components/events/event-list/event-list';
import { EventFormComponent } from './components/events/event-form/event-form';
import { SessionComponent } from './components/sessions/session/session';
import { SpeakerComponent } from './components/speakers/speaker/speaker';
import { DashboardComponent } from './components/dashboard/dashboard';

@NgModule({
  declarations: [
    App,
    LoginComponent,
    RegisterComponent,
    EventListComponent,
    EventFormComponent,
    SessionComponent,
    SpeakerComponent,
    DashboardComponent,
  ],
  imports: [BrowserModule, HttpClientModule, FormsModule, ReactiveFormsModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
