from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from app.database import Base, engine,get_db
from app.api.products import router as product_router
from app.api.customers import router as customer_router
from app.models.product import Product
from app.models.customer import Customer
from app.models.order import Order
from app.models.order_item import OrderItem
from app.api.orders import router as order_router
from fastapi.middleware.cors import CORSMiddleware

Base.metadata.create_all(bind=engine)
app = FastAPI(
    title="Inventory Management API"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    product_router,
    prefix="/products",
    tags=["Products"]
)

app.include_router(
    customer_router,
    prefix="/customers",
    tags=["Customers"]
)

app.include_router(
    order_router,
    prefix="/orders",
    tags=["Orders"]
)

@app.get("/dashboard")
def dashboard(
    db: Session = Depends(get_db)
):
    return {
        "total_products":
            db.query(Product).count(),

        "total_customers":
            db.query(Customer).count(),

        "total_orders":
            db.query(Order).count(),

        "low_stock_products":
            db.query(Product)
              .filter(Product.stock_quantity < 5)
              .count()
    }
