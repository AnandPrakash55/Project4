export interface EventModel {
  id: number;
  title: string;
  description: string;
  location: string;
  eventDate: string;
  totalSeats?: number;
}
