import { Injectable } from "@nestjs/common";

import { CreateItemRequest } from "./dto/create-item.request";
import { Item } from "./item.interface";

@Injectable()
export class ItemsService {
  private readonly items: Item[] = [];
  private itemId = 0;

  async createItem(request: CreateItemRequest) {
    const item = { id: ++this.itemId, ...request };

    this.items.push(item);

    return item;
  }
}
