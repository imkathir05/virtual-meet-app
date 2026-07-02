from rest_framework import permissions, serializers, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Meeting


class MeetingSerializer(serializers.ModelSerializer):
    host_name = serializers.CharField(source="host.get_display_name", read_only=True)

    class Meta:
        model = Meeting
        fields = (
            "id",
            "title",
            "room_name",
            "host",
            "host_name",
            "is_active",
            "created_at",
        )
        read_only_fields = ("room_name", "host", "created_at")


class MeetingCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Meeting
        fields = ("title",)


class MeetingViewSet(viewsets.ModelViewSet):
    queryset = Meeting.objects.select_related("host").all()
    http_method_names = ["get", "post", "head", "options"]

    def get_serializer_class(self):
        if self.action == "create":
            return MeetingCreateSerializer
        return MeetingSerializer

    def get_permissions(self):
        if self.action in ("join", "retrieve"):
            return [permissions.IsAuthenticated()]
        return super().get_permissions()

    def perform_create(self, serializer):
        serializer.save(host=self.request.user)

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        meeting = serializer.instance
        return Response(
            MeetingSerializer(meeting).data,
            status=201,
        )

    @action(detail=True, methods=["post"])
    def join(self, request, pk=None):
        meeting = self.get_object()
        if not meeting.is_active:
            return Response({"detail": "This meeting is no longer active."}, status=400)
        return Response(meeting.create_livekit_token(request.user))

    @action(detail=False, methods=["post"], url_path="join-by-code")
    def join_by_code(self, request):
        room_name = request.data.get("room_name", "").strip().upper()
        if not room_name:
            return Response({"detail": "room_name is required."}, status=400)

        try:
            meeting = Meeting.objects.get(room_name=room_name, is_active=True)
        except Meeting.DoesNotExist:
            return Response({"detail": "Meeting not found."}, status=404)

        return Response(
            {
                "meeting": MeetingSerializer(meeting).data,
                **meeting.create_livekit_token(request.user),
            }
        )
