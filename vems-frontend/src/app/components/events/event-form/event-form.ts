import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EventService } from '../../../services/event';

@Component({
  selector: 'app-event-form',
  standalone: false,
  templateUrl: './event-form.html',
  styleUrl: './event-form.css',
})
export class EventFormComponent {
  private readonly fb = inject(FormBuilder);
  isEditMode = false;
  eventId = 0;
  message = '';
  errorMessage = '';

  eventForm = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    location: ['', Validators.required],
    eventDate: ['', Validators.required],
    totalSeats: [0, Validators.required],
  });

  constructor(
    private readonly eventService: EventService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.eventId = Number(id);
      this.eventService.getEventById(this.eventId).subscribe((event) => {
        this.eventForm.patchValue(event);
      });
    }
  }

  submit(): void {
    if (this.eventForm.invalid) {
      this.eventForm.markAllAsTouched();
      return;
    }

    const payload = this.eventForm.getRawValue() as any;
    const request$ = this.isEditMode
      ? this.eventService.updateEvent(this.eventId, payload)
      : this.eventService.addEvent(payload);

    request$.subscribe({
      next: () => {
        this.message = this.isEditMode ? 'Event updated successfully.' : 'Event created successfully.';
        setTimeout(() => this.router.navigate(['/admin/events']), 700);
      },
      error: () => {
        this.errorMessage = 'Could not save event.';
      },
    });
  }
}
