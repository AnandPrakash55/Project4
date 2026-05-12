import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { SpeakerModel } from '../models/speaker.model';
import { UserService } from './user';

@Injectable({
  providedIn: 'root',
})
export class SpeakerService {
  private readonly apiUrl = `${environment.apiBaseUrl}/speakers`;

  constructor(
    private readonly http: HttpClient,
    private readonly userService: UserService,
  ) {}

  getSpeakers(): Observable<SpeakerModel[]> {
    return this.http.get<SpeakerModel[]>(this.apiUrl);
  }

  addSpeaker(payload: Partial<SpeakerModel>): Observable<SpeakerModel> {
    return this.http.post<SpeakerModel>(this.apiUrl, payload, this.withAuth());
  }

  deleteSpeaker(id: number): Observable<unknown> {
    return this.http.delete(`${this.apiUrl}/${id}`, this.withAuth());
  }

  private withAuth() {
    const token = this.userService.getToken();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token ?? ''}`,
    });
    return { headers };
  }
}
