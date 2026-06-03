from pydantic import BaseModel
from typing import List

class OrderItemRequest(BaseModel):
    product_id: str
    quantity: int

class OrderCreate(BaseModel):
    customer_id: str
    items: List[OrderItemRequest]