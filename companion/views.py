from django.shortcuts import render


def doctor_view(request):
    context = {
        "page_title": "Doctor Summary",
    }
    return render(request, "doctor.html", context)


def admin_dashboard_view(request):
    context = {
        "page_title": "Admin Dashboard",
    }
    return render(request, "admin_dashboard.html", context)
