from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.order import Order
from app.models.order_item import OrderItem
from app.models.product import Product
from app.models.customer import Customer

from app.schemas.order import OrderCreate

router = APIRouter()
@router.post("/")
def create_order(
    order: OrderCreate,
    db: Session = Depends(get_db)
):
    # Validate customer exists
    customer = db.query(Customer).filter(
        Customer.id == order.customer_id
    ).first()

    if not customer:
        raise HTTPException(
            status_code=404,
            detail="Customer not found"
        )

    total_amount = 0

    # Validate products and calculate total
    for item in order.items:

        product = db.query(Product).filter(
            Product.id == item.product_id
        ).first()

        if not product:
            raise HTTPException(
                status_code=404,
                detail="Product not found"
            )

        if product.stock_quantity < item.quantity:
            raise HTTPException(
                status_code=400,
                detail=f"Insufficient stock for {product.name}"
            )

        total_amount += product.price * item.quantity

    # Create Order
    new_order = Order(
        customer_id=order.customer_id,
        total_amount=total_amount
    )

    db.add(new_order)
    db.commit()
    db.refresh(new_order)

    # Create Order Items and reduce stock
    for item in order.items:

        product = db.query(Product).filter(
            Product.id == item.product_id
        ).first()

        # Reduce inventory
        product.stock_quantity -= item.quantity

        order_item = OrderItem(
            order_id=new_order.id,
            product_id=item.product_id,
            quantity=item.quantity
        )

        db.add(order_item)

    db.commit()

    return {
        "order_id": str(new_order.id),
        "customer_id": str(new_order.customer_id),
        "total_amount": total_amount,
        "message": "Order created successfully"
    }

@router.get("/")
def get_orders(
    db: Session = Depends(get_db)
):
    orders = db.query(Order).all()

    result = []

    for order in orders:

        customer = db.query(Customer).filter(
            Customer.id == order.customer_id
        ).first()

        order_items = db.query(OrderItem).filter(
            OrderItem.order_id == order.id
        ).all()

        for item in order_items:

            product = db.query(Product).filter(
                Product.id == item.product_id
            ).first()

            result.append({
                "customer_name": customer.full_name,
                "order_id": str(order.id),
                "product_name": product.name,
                "quantity": item.quantity,
                "total_amount": order.total_amount
            })

    return result

@router.get("/{order_id}")
def get_order(
    order_id: str,
    db: Session = Depends(get_db)
):
    order = db.query(Order).filter(
        Order.id == order_id
    ).first()

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    return order

@router.delete("/{order_id}")
def delete_order(
    order_id: str,
    db: Session = Depends(get_db)
):
    order = db.query(Order).filter(
        Order.id == order_id
    ).first()

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    db.delete(order)
    db.commit()

    return {
        "message": "Order deleted"
    }