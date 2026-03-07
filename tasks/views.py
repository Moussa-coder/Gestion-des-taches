"""
Vues de l'application tasks : page d'accueil et traitement des actions CRUD.
"""
from django.shortcuts import render, redirect, get_object_or_404
from django.views.decorators.http import require_http_methods
from .models import Tasks


@require_http_methods(["GET", "POST"])
def home(request):
    """
    Page d'accueil : affiche la liste des tâches et traite les actions
    create, toggle, delete, update selon le champ POST « action ».
    """
    if request.method == "POST":
        action = request.POST.get("action")
        task_id = request.POST.get("task_id")

        if action == "create":
            title = (request.POST.get("title") or "").strip()
            if title:
                Tasks.objects.create(
                    title=title,
                    description=(request.POST.get("description") or "").strip(),
                )
            return redirect("tasks:home")

        if action == "toggle" and task_id:
            task = get_object_or_404(Tasks, pk=task_id)
            task.completed = not task.completed
            task.save()
            return redirect("tasks:home")

        if action == "delete" and task_id:
            task = get_object_or_404(Tasks, pk=task_id)
            task.delete()
            return redirect("tasks:home")

        if action == "update" and task_id:
            task = get_object_or_404(Tasks, pk=task_id)
            title = (request.POST.get("title") or "").strip()
            if title:
                task.title = title
                task.description = (request.POST.get("description") or "").strip()
                task.save()
            return redirect("tasks:home")

    tasks = Tasks.objects.all().order_by("-id")
    return render(request, "tasks/index.html", {"tasks": tasks})
