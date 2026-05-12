import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { SpeakerModel } from '../../../models/speaker.model';
import { SpeakerService } from '../../../services/speaker';

@Component({
  selector: 'app-speaker',
  standalone: false,
  templateUrl: './speaker.html',
  styleUrl: './speaker.css',
})
export class SpeakerComponent {
  private readonly fb = inject(FormBuilder);
  speakers: SpeakerModel[] = [];
  message = '';
  errorMessage = '';

  speakerForm = this.fb.group({
    name: ['', Validators.required],
    expertise: ['', Validators.required],
  });

  constructor(
    private readonly speakerService: SpeakerService,
  ) {}

  ngOnInit(): void {
    this.loadSpeakers();
  }

  loadSpeakers(): void {
    this.speakerService.getSpeakers().subscribe({
      next: (data) => (this.speakers = data),
      error: () => (this.errorMessage = 'Could not load speakers.'),
    });
  }

  addSpeaker(): void {
    if (this.speakerForm.invalid) {
      this.speakerForm.markAllAsTouched();
      return;
    }
    this.speakerService.addSpeaker(this.speakerForm.getRawValue() as any).subscribe({
      next: () => {
        this.message = 'Speaker added successfully.';
        this.speakerForm.reset();
        this.loadSpeakers();
      },
      error: () => (this.errorMessage = 'Could not add speaker.'),
    });
  }

  deleteSpeaker(id: number): void {
    this.speakerService.deleteSpeaker(id).subscribe({
      next: () => {
        this.message = 'Speaker deleted.';
        this.loadSpeakers();
      },
      error: () => (this.errorMessage = 'Could not delete speaker.'),
    });
  }
}
