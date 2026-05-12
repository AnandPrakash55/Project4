import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { EventModel } from '../../../models/event.model';
import { EventService } from '../../../services/event';
import { UserService } from '../../../services/user';

@Component({
  selector: 'app-event-list',
  standalone: false,
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventListComponent {
  events: EventModel[] = [];
  pageNumber = 1;
  readonly pageSize = 6;
  message = '';
  errorMessage = '';

  constructor(
    private readonly eventService: EventService,
    private readonly userService: UserService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  get isAdmin(): boolean {
    return this.userService.getRole().toLowerCase() === 'admin';
  }

  get canRegister(): boolean {
    return this.userService.isLoggedIn() && !this.isAdmin;
  }

  loadEvents(): void {
    this.eventService.getEvents(this.pageNumber, this.pageSize).subscribe({
      next: (data) => {
        this.events = data;
      },
      error: () => {
        this.errorMessage = 'Could not load events.';
      },
    });
  }

  nextPage(): void {
    this.pageNumber += 1;
    this.loadEvents();
  }

  previousPage(): void {
    if (this.pageNumber > 1) {
      this.pageNumber -= 1;
      this.loadEvents();
    }
  }

  deleteEvent(id: number): void {
    this.eventService.deleteEvent(id).subscribe({
      next: () => {
        this.message = 'Event deleted successfully.';
        this.loadEvents();
      },
      error: () => {
        this.errorMessage = 'Delete failed.';
      },
    });
  }

  registerForEvent(id: number): void {
    this.eventService.registerForEvent(id).subscribe({
      next: () => {
        this.message = 'Event registration successful.';
      },
      error: () => {
        this.errorMessage = 'Could not register for event.';
      },
    });
  }

  goToCreate(): void {
    this.router.navigate(['/admin/events/new']);
  }

  goToEdit(id: number): void {
    this.router.navigate(['/admin/events/edit', id]);
  }
}
