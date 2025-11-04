import { Injectable, NotFoundException } from "@nestjs/common";

import { CreatePaymentRequest } from "./dto/create-payment.request";
import { Payment } from "./schema/payment.schema";

@Injectable()
export class PaymentsService {
  private readonly payments: Payment[] = [];
  private paymentsCount = 0;

  createPayment(request: CreatePaymentRequest) {
    const payment: Payment = {
      ...request,
      id: ++this.paymentsCount,
    };

    this.payments.push(payment);

    return payment;
  }

  getPaymentById(id: number) {
    const payment = this.payments.find((payment) => payment.id === id);

    if (!payment) {
      throw new NotFoundException("Payment not found");
    }

    return payment;
  }
}
