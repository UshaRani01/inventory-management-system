import uuid

from sqlalchemy import Column, String, Float, Integer
from sqlalchemy.dialects.postgresql import UUID

from app.database import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(UUID(as_uuid=True),
                primary_key=True,
                default=uuid.uuid4)

    name = Column(String, nullable=False)

    sku = Column(String,
                 unique=True,
                 nullable=False)

    price = Column(Float,
                   nullable=False)

    stock_quantity = Column(Integer,
                            nullable=False)