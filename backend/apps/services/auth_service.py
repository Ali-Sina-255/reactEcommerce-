from apps.auth.models import User
from apps.config.security import (
    create_access_token,
    create_refresh_token,
    hash_password,
    verify_password,
)
from apps.schema.auth_schemas import (
    AuthResponse,
    RegisterRequest,
    UserResponse,
    UserRole,
)
from sqlalchemy import select
from sqlalchemy.orm import Session


class EmailAlreadyExistsError(Exception):
    """Raised when an email already exists."""


class InvalidCredentialsError(Exception):
    """Raised when credentials are invalid."""


class AuthService:
    def __init__(self, db: Session) -> None:
        self.db = db

    def get_user_by_email(self, email: str) -> User | None:
        normalized_email = email.strip().lower()

        return self.db.scalar(select(User).where(User.email == normalized_email))

    def _create_auth_response(self, user: User) -> AuthResponse:
        return AuthResponse(
            access_token=create_access_token(user.email),
            refresh_token=create_refresh_token(user.email),
            token_type="bearer",
            user=UserResponse(
                id=user.id,
                name=user.name,
                email=user.email,
                role=user.role,
            ),
        )

    def register_user(self, payload: RegisterRequest) -> AuthResponse:
        normalized_email = payload.email.strip().lower()

        if self.get_user_by_email(normalized_email):
            raise EmailAlreadyExistsError("An account with this email already exists")

        user = User(
            name=payload.name.strip(),
            email=normalized_email,
            hashed_password=hash_password(payload.password),
            role=UserRole.USER,
        )

        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)

        return self._create_auth_response(user)

    def authenticate_user(
        self,
        email: str,
        password: str,
    ) -> AuthResponse:
        user = self.get_user_by_email(email)

        if not user or not verify_password(
            password,
            user.hashed_password,
        ):
            raise InvalidCredentialsError("Invalid email or password")

        return self._create_auth_response(user)

    def refresh_user_token(self, user: User) -> AuthResponse:
        return self._create_auth_response(user)
