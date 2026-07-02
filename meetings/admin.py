from django.contrib import admin

from .models import Meeting


@admin.register(Meeting)
class MeetingAdmin(admin.ModelAdmin):
    list_display = ("title", "room_name", "host", "is_active", "created_at")
    search_fields = ("title", "room_name", "host__username")
    list_filter = ("is_active",)
