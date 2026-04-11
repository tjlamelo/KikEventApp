import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import ResponseType from '../models/api_resp.model';

export interface PublishedEventRow {
  id: number;
  title: string;
  description?: string | null;
  startsAt?: string;
  endsAt?: string;
  ticketPriceXaf?: number | null;
  maxTickets?: number | null;
  ticketsSold?: number;
  category?: string;
  location?: { id?: number; label?: string; city?: string; country?: string } | null;
  onlineMeeting?: boolean;
  meetingUrl?: string | null;
}

export interface MyTicketRow {
  id: number;
  eventId: number;
  eventTitle: string;
  qrPayload: string;
  ticketCode: string;
  unitPriceXaf?: number | null;
  used: boolean;
  usedAt?: string | null;
  createdAt?: string;
}

@Injectable({ providedIn: 'root' })
export class EventsTicketsService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;

  listPublished(page = 0, size = 50): Observable<ResponseType<{ events: PublishedEventRow[]; totalElements?: number }>> {
    const params = new HttpParams().set('page', String(page)).set('size', String(size));
    return this.http.get<ResponseType<{ events: PublishedEventRow[]; totalElements?: number }>>(
      `${this.base}/events`,
      { params }
    );
  }

  purchaseTickets(eventId: number, quantity = 1): Observable<ResponseType<{ tickets: MyTicketRow[] }>> {
    return this.http.post<ResponseType<{ tickets: MyTicketRow[] }>>(
      `${this.base}/events/${eventId}/tickets/purchase`,
      { quantity }
    );
  }

  getMyTickets(): Observable<ResponseType<{ tickets: MyTicketRow[] }>> {
    return this.http.get<ResponseType<{ tickets: MyTicketRow[] }>>(`${this.base}/me/tickets`);
  }

  scanTicket(ticketCode: string): Observable<ResponseType<Record<string, unknown>>> {
    return this.http.post<ResponseType<Record<string, unknown>>>(`${this.base}/control/tickets/scan`, {
      ticketCode
    });
  }
}
