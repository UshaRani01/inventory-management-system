from pydantic import BaseModel, EmailStr

class CustomerCreate(BaseModel):
    full_name: str
    email: EmailStr
    phone: str