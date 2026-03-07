from django.db import models


class Tasks(models.Model):
    """Tâche : titre, description optionnelle, statut complété ou non."""

    title = models.CharField("Titre", max_length=200)
    description = models.TextField("Description", blank=True, default="")
    completed = models.BooleanField("Terminée", default=False)

    class Meta:
        verbose_name = "Tâche"
        verbose_name_plural = "Tâches"
        ordering = ["-id"]

    def __str__(self):
        return self.title