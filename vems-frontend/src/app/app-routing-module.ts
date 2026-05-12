import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { EventFormComponent } from './components/events/event-form/event-form';
import { EventListComponent } from './components/events/event-list/event-list';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { SessionComponent } from './components/sessions/session/session';
import { SpeakerComponent } from './components/speakers/speaker/speaker';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'home', component: EventListComponent },

  { path: 'admin/dashboard', component: DashboardComponent, canActivate: [authGuard, roleGuard('admin')] },
  { path: 'admin/events', component: EventListComponent, canActivate: [authGuard, roleGuard('admin')] },
  { path: 'admin/events/new', component: EventFormComponent, canActivate: [authGuard, roleGuard('admin')] },
  { path: 'admin/events/edit/:id', component: EventFormComponent, canActivate: [authGuard, roleGuard('admin')] },
  { path: 'admin/sessions', component: SessionComponent, canActivate: [authGuard, roleGuard('admin')] },
  { path: 'admin/speakers', component: SpeakerComponent, canActivate: [authGuard, roleGuard('admin')] },

  { path: 'participant/events', component: EventListComponent, canActivate: [authGuard] },
  { path: 'participant/sessions', component: SessionComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '/home' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
