import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import ResponseType from '../models/api_resp.model';

export type BillingPeriod = 'MONTHLY' | 'YEARLY';
export type MockPaymentMethod = 'MTN_MOMO' | 'ORANGE_MONEY' | 'CARD_TEST' | 'MOCK_WALLET';

export interface SubscriptionPlanRow {
  id: number;
  code: string;
  name: string;
  description?: string | null;
  priceMonthly?: number | null;
  priceYearly?: number | null;
  currency?: string;
  tier?: string;
}

@Injectable({ providedIn: 'root' })
export class OrganizerSubscriptionService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;

  listPlans(): Observable<ResponseType<{ plans: SubscriptionPlanRow[] }>> {
    return this.http.get<ResponseType<{ plans: SubscriptionPlanRow[] }>>(`${this.base}/subscription-plans`);
  }

  getMySubscription(): Observable<ResponseType<unknown>> {
    return this.http.get<ResponseType<unknown>>(`${this.base}/organizer/subscription`);
  }

  mockCheckout(body: {
    planCode: string;
    billingPeriod: BillingPeriod;
    paymentMethod: MockPaymentMethod;
  }): Observable<ResponseType<unknown>> {
    return this.http.post<ResponseType<unknown>>(`${this.base}/organizer/subscription/mock-checkout`, body);
  }
}
