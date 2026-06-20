from django.urls import path

from .views import admin_dashboard_view, doctor_view

app_name = "companion"

urlpatterns = [
    path("doctor/", doctor_view, name="doctor"),
    path("admin-dashboard/", admin_dashboard_view, name="admin_dashboard"),
]
