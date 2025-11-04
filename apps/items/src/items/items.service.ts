import { Inject, Injectable } from "@nestjs/common";

import { type Client, CLIENTS } from "src/clients/clients.interface";

import { CreateItemRequest } from "./dto/create-item.request";
import { Item } from "./item.interface";

@Injectable()
export class ItemsService {
  private readonly items: Item[] = [];
  private itemId = 0;

  constructor(@Inject(CLIENTS) private readonly clients: Client) {}

  async createItem(request: CreateItemRequest) {
    const item = { id: ++this.itemId, ...request };

    const payment = await this.clients.paymentsClient.payments.getPayment.query(
      {
        id: request.paymentId,
      },
    );

    item.paymentId = payment.id;

    this.items.push(item);

    return item;
  }
}
