import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { SessionModel } from '../../../models/session.model';
import { SessionService } from '../../../services/session';

@Component({
  selector: 'app-session',
  standalone: false,
  templateUrl: './session.html',
  styleUrl: './session.css',
})
export class SessionComponent {
  private readonly fb = inject(FormBuilder);
  sessions: SessionModel[] = [];
  message = '';
  errorMessage = '';

  sessionForm = this.fb.group({
    eventId: [0, Validators.required],
    title: ['', Validators.required],
    sessionDateTime: ['', Validators.required],
    speakerId: [0],
  });

  constructor(
    private readonly sessionService: SessionService,
  ) {}

  ngOnInit(): void {
    this.loadParticipantSessions();
  }

  loadParticipantSessions(): void {
    this.sessionService.getParticipantSessions().subscribe({
      next: (data) => {
        this.sessions = data;
      },
      error: () => {
        this.errorMessage = 'Could not load sessions.';
      },
    });
  }

  addSession(): void {
    if (this.sessionForm.invalid) {
      this.sessionForm.markAllAsTouched();
      return;
    }
    this.sessionService.addSession(this.sessionForm.getRawValue() as any).subscribe({
      next: () => {
        this.message = 'Session added successfully.';
        this.loadParticipantSessions();
        this.sessionForm.reset({ eventId: 0, title: '', sessionDateTime: '', speakerId: 0 });
      },
      error: () => {
        this.errorMessage = 'Could not add session.';
      },
    });
  }
}
