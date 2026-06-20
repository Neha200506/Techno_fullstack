from django.db import models


class DoctorSummary(models.Model):
    patient_name = models.CharField(max_length=255)
    age = models.PositiveSmallIntegerField()
    gender = models.CharField(max_length=32)
    symptoms = models.TextField()
    ai_summary = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Doctor Summary"
        verbose_name_plural = "Doctor Summaries"

    def __str__(self):
        return f"{self.patient_name} - {self.gender} ({self.age})"


class ActivityLog(models.Model):
    module = models.CharField(max_length=128)
    action = models.CharField(max_length=255)
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-timestamp"]
        verbose_name = "Activity Log"
        verbose_name_plural = "Activity Logs"

    def __str__(self):
        return f"[{self.timestamp:%Y-%m-%d %H:%M:%S}] {self.module}: {self.action}"
