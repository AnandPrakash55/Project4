import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { SessionModel } from '../models/session.model';
import { UserService } from './user';

@Injectable({
  providedIn: 'root',
})
export class SessionService {
  private readonly apiUrl = `${environment.apiBaseUrl}/sessions`;

  constructor(
    private readonly http: HttpClient,
    private readonly userService: UserService,
  ) {}

  getSessionsByEvent(eventId: number): Observable<SessionModel[]> {
    return this.http.get<SessionModel[]>(`${this.apiUrl}/event/${eventId}`);
  }

  getParticipantSessions(): Observable<SessionModel[]> {
    return this.http.get<SessionModel[]>(`${this.apiUrl}/my`, this.withAuth());
  }

  addSession(payload: Partial<SessionModel>): Observable<SessionModel> {
    return this.http.post<SessionModel>(this.apiUrl, payload, this.withAuth());
  }

  assignSpeaker(sessionId: number, speakerId: number): Observable<unknown> {
    return this.http.patch(
      `${this.apiUrl}/${sessionId}/speaker/${speakerId}`,
      {},
      this.withAuth(),
    );
  }

  private withAuth() {
    const token = this.userService.getToken();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token ?? ''}`,
    });
    return { headers };
  }
}
