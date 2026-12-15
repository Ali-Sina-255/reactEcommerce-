from typing import Annotated

import jwt
from apps.auth.models import User
from apps.config.security import (
    decode_access_token,
    decode_refresh_token,
)
from apps.db import get_db
from apps.schema.auth_schemas import (
    AuthResponse,
    LoginRequest,
    RefreshTokenRequest,
    RegisterRequest,
    UserResponse,
)
from apps.services import (
    AuthService,
    EmailAlreadyExistsError,
    InvalidCredentialsError,
)
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import (
    OAuth2PasswordBearer,
    OAuth2PasswordRequestForm,
)
from sqlalchemy.orm import Session

router = APIRouter(prefix="/auth", tags=["auth"])

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


def get_auth_service(
    db: Annotated[Session, Depends(get_db)],
) -> AuthService:
    return AuthService(db)


def get_current_user(
    token: Annotated[str, Depends(oauth2_scheme)],
    auth_service: Annotated[AuthService, Depends(get_auth_service)],
) -> User:

    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid or expired access token",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        payload = decode_access_token(token)
        email = payload.get("sub")

        if not email:
            raise credentials_exception

    except jwt.PyJWTError:
        raise credentials_exception

    user = auth_service.get_user_by_email(email)

    if user is None:
        raise credentials_exception

    return user


# =========================
# REGISTER
# =========================


@router.post(
    "/register",
    response_model=AuthResponse,
    status_code=status.HTTP_201_CREATED,
)
def register(
    payload: RegisterRequest,
    auth_service: Annotated[AuthService, Depends(get_auth_service)],
) -> AuthResponse:

    try:
        return auth_service.register_user(payload)

    except EmailAlreadyExistsError as exc:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=str(exc),
        ) from exc


# =========================
# LOGIN
# =========================


@router.post("/login", response_model=AuthResponse)
def login(
    payload: LoginRequest,
    auth_service: Annotated[AuthService, Depends(get_auth_service)],
) -> AuthResponse:

    try:
        return auth_service.authenticate_user(
            email=payload.email,
            password=payload.password,
        )

    except InvalidCredentialsError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(exc),
            headers={"WWW-Authenticate": "Bearer"},
        ) from exc


# =========================
# REFRESH TOKEN
# =========================


@router.post("/refresh", response_model=AuthResponse)
def refresh_token(
    payload: RefreshTokenRequest,
    auth_service: Annotated[AuthService, Depends(get_auth_service)],
) -> AuthResponse:

    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid or expired refresh token",
    )

    try:
        token_payload = decode_refresh_token(payload.refresh_token)

        email = token_payload.get("sub")

        if not email:
            raise credentials_exception

    except jwt.PyJWTError:
        raise credentials_exception

    user = auth_service.get_user_by_email(email)

    if user is None:
        raise credentials_exception

    return auth_service.refresh_user_token(user)


# =========================
# CURRENT USER
# =========================


@router.get("/me", response_model=UserResponse)
def get_me(
    current_user: Annotated[User, Depends(get_current_user)],
) -> UserResponse:
    return UserResponse(
        id=current_user.id,
        name=current_user.name,
        email=current_user.email,
        role=current_user.role,
    )
