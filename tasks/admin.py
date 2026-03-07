from django.contrib import admin
from .models import Tasks


@admin.register(Tasks)
class TasksAdmin(admin.ModelAdmin):
    list_display = ("title", "completed", "description_short")
    list_filter = ("completed",)
    search_fields = ("title", "description")
    ordering = ("-id",)

    @admin.display(description="Description")
    def description_short(self, obj):
        if not obj.description:
            return "—"
        return obj.description[:50] + "…" if len(obj.description) > 50 else obj.description
