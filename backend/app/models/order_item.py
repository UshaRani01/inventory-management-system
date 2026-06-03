import uuid

from sqlalchemy import Column,Integer,ForeignKey
from sqlalchemy.dialects.postgresql import UUID

from app.database import Base

class OrderItem(Base):
    __tablename__ = "order_items"

    id = Column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )

    order_id = Column(
        UUID(as_uuid=True),
        ForeignKey("orders.id")
    )

    product_id = Column(
        UUID(as_uuid=True),
        ForeignKey("products.id")
    )

    quantity = Column(Integer)