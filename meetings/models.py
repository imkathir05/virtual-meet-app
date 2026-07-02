import secrets
import string

from django.conf import settings
from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()


def generate_room_code(length: int = 10) -> str:
    alphabet = string.ascii_uppercase + string.digits
    return "".join(secrets.choice(alphabet) for _ in range(length))


class Meeting(models.Model):
    title = models.CharField(max_length=200)
    room_name = models.CharField(max_length=64, unique=True, editable=False)
    host = models.ForeignKey(User, on_delete=models.CASCADE, related_name="hosted_meetings")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def save(self, *args, **kwargs):
        if not self.room_name:
            self.room_name = generate_room_code()
        super().save(*args, **kwargs)

    def create_livekit_token(self, user) -> dict:
        from livekit.api import AccessToken, VideoGrants

        identity = f"user-{user.id}"
        name = user.get_display_name()

        token = (
            AccessToken(settings.LIVEKIT_API_KEY, settings.LIVEKIT_API_SECRET)
            .with_identity(identity)
            .with_name(name)
            .with_grants(
                VideoGrants(
                    room_join=True,
                    room=self.room_name,
                    can_publish=True,
                    can_subscribe=True,
                )
            )
            .to_jwt()
        )

        return {
            "token": token,
            "url": settings.LIVEKIT_URL,
            "room_name": self.room_name,
            "identity": identity,
            "name": name,
        }
