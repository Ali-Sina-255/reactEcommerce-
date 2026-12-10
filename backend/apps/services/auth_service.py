from apps.config.security import create_access_token, hash_password, verify_password
from apps.db import User
from apps.schema.auth_schemas import AuthResponse, RegisterRequest, UserResponse
from sqlalchemy import select
from sqlalchemy.orm import Session


class EmailAlreadyExistsError(Exception):
    """Raised when registering with an email already present in the database."""


class InvalidCredentialsError(Exception):
    """Raised when login credentials are invalid."""


class AuthService:
    def __init__(self, db: Session) -> None:
        self.db = db

    def get_user_by_email(self, email: str) -> User | None:
        normalized_email = email.strip().lower()
        return self.db.scalar(select(User).where(User.email == normalized_email))

    def register_user(self, payload: RegisterRequest) -> AuthResponse:
        normalized_email = payload.email.strip().lower()
        if self.get_user_by_email(normalized_email) is not None:
            raise EmailAlreadyExistsError("An account with this email already exists")

        user = User(
            name=payload.name.strip(),
            email=normalized_email,
            hashed_password=hash_password(payload.password),
        )
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)

        token = create_access_token(subject=user.email)
        return AuthResponse(
            access_token=token,
            user=UserResponse(id=user.id, name=user.name, email=user.email),
        )

    def authenticate_user(self, email: str, password: str) -> AuthResponse:
        user = self.get_user_by_email(email)
        if not user or not verify_password(password, user.hashed_password):
            raise InvalidCredentialsError("Invalid email or password")

        token = create_access_token(subject=user.email)
        return AuthResponse(
            access_token=token,
            user=UserResponse(id=user.id, name=user.name, email=user.email),
        )
