from typing import Annotated

import jwt
from apps.config.security import (
    create_access_token,
    decode_access_token,
    hash_password,
    verify_password,
)
from apps.db.store import UserRecord, user_store
from apps.schema.auth_schemas import AuthResponse, RegisterRequest, UserResponse
from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm

app = FastAPI(title="Ecommerce Auth API")

# Allow your React dev server to send requests with Authorization headers
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


def get_current_user(token: Annotated[str, Depends(oauth2_scheme)]) -> UserRecord:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid or expired token",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = decode_access_token(token)
        email: str | None = payload.get("sub")
        if not email:
            raise credentials_exception
    except jwt.PyJWTError:
        raise credentials_exception

    user = user_store.get_by_email(email)
    if user is None:
        raise credentials_exception
    return user


@app.post(
    "/auth/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED
)
def register(payload: RegisterRequest) -> AuthResponse:
    if user_store.get_by_email(payload.email):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists",
        )

    user = user_store.create_user(
        name=payload.name,
        email=payload.email,
        hashed_password=hash_password(payload.password),
    )
    token = create_access_token(subject=user.email)

    return AuthResponse(
        access_token=token,
        user=UserResponse(id=user.id, name=user.name, email=user.email),
    )


@app.post("/auth/login", response_model=AuthResponse)
def login(form_data: Annotated[OAuth2PasswordRequestForm, Depends()]) -> AuthResponse:
    # OAuth2PasswordRequestForm sends the login identifier in `form_data.username`
    user = user_store.get_by_email(form_data.username)
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    token = create_access_token(subject=user.email)
    return AuthResponse(
        access_token=token,
        user=UserResponse(id=user.id, name=user.name, email=user.email),
    )


@app.get("/auth/me", response_model=UserResponse)
def get_me(
    current_user: Annotated[UserRecord, Depends(get_current_user)],
) -> UserResponse:
    return UserResponse(
        id=current_user.id,
        name=current_user.name,
        email=current_user.email,
    )
