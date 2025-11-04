import { Injectable } from "@nestjs/common";

import { CreatePaymentRequest } from "./dto/create-payment.request";

@Injectable()
export class PaymentsService {
  private readonly payments: any = [];
  private paymentsCount = 0;

  createPayment(request: CreatePaymentRequest) {
    const payment = {
      ...request,
      id: ++this.paymentsCount,
    };

    this.payments.push(payment);

    return payment;
  }
}
