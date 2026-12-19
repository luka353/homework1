from django.shortcuts import render

admins_database = [
    {"id": 0, "admin_name": "aleksandre", "role": "main_staff"},
    {"id": 1, "admin_name": "nika", "role": "moderator"},
    {"id": 2, "admin_name": "giorgi", "role": "support"},
    {"id": 3, "admin_name": "luka", "role": "developer"},
    {"id": 4, "admin_name": "soso", "role": "manager"},
    {"id": 5, "admin_name": "mari", "role": "content_admin"},
    {"id": 6, "admin_name": "saba", "role": "security"},
    {"id": 7, "admin_name": "elene", "role": "staff"},
]

def admins_list(request):
    return render(request, "admins/list.html", {
        "admins": admins_database
    })

def admin_detail(request, admin_id):
    admin = next(
        (item for item in admins_database if item["id"] == admin_id),
        None
    )

    return render(request, "admins/detail.html", {
        "admin": admin
    })