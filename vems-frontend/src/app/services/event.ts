import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { EventModel } from '../models/event.model';
import { UserService } from './user';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  private readonly apiUrl = `${environment.apiBaseUrl}/events`;

  constructor(
    private readonly http: HttpClient,
    private readonly userService: UserService,
  ) {}

  getEvents(pageNumber = 1, pageSize = 6): Observable<EventModel[]> {
    const params = new HttpParams().set('pageNumber', pageNumber).set('pageSize', pageSize);
    return this.http.get<EventModel[]>(this.apiUrl, { params });
  }

  getEventById(id: number): Observable<EventModel> {
    return this.http.get<EventModel>(`${this.apiUrl}/${id}`);
  }

  addEvent(payload: Partial<EventModel>): Observable<EventModel> {
    return this.http.post<EventModel>(this.apiUrl, payload, this.withAuth());
  }

  updateEvent(id: number, payload: Partial<EventModel>): Observable<unknown> {
    return this.http.put(`${this.apiUrl}/${id}`, payload, this.withAuth());
  }

  deleteEvent(id: number): Observable<unknown> {
    return this.http.delete(`${this.apiUrl}/${id}`, this.withAuth());
  }

  registerForEvent(eventId: number): Observable<unknown> {
    return this.http.post(`${this.apiUrl}/${eventId}/register`, {}, this.withAuth());
  }

  private withAuth() {
    const token = this.userService.getToken();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token ?? ''}`,
    });
    return { headers };
  }
}
