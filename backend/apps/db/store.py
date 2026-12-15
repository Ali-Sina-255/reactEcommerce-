from dataclasses import dataclass
from enum import Enum


class UserRole(str, Enum):
    USER = "USER"
    ADMIN = "ADMIN"


@dataclass
class UserRecord:
    id: int
    name: str
    email: str
    hashed_password: str
    role: UserRole = UserRole.USER


class InMemoryUserStore:
    def __init__(self) -> None:
        self._by_email: dict[str, UserRecord] = {}
        self._next_id = 1

    def get_by_email(self, email: str) -> UserRecord | None:
        return self._by_email.get(email.strip().lower())

    def create_user(
        self,
        name: str,
        email: str,
        hashed_password: str,
        role: UserRole = UserRole.USER,
    ) -> UserRecord:
        normalized_email = email.strip().lower()

        user = UserRecord(
            id=self._next_id,
            name=name.strip(),
            email=normalized_email,
            hashed_password=hashed_password,
            role=role,
        )

        self._next_id += 1
        self._by_email[normalized_email] = user

        return user


user_store = InMemoryUserStore()
