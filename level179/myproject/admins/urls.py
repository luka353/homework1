from django.urls import path
from . import views

urlpatterns = [
    path("", views.admins_list, name="admins_list"),
    path("<int:admin_id>/", views.admin_detail, name="admin_detail"),
]