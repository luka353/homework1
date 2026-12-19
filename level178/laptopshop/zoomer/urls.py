from django.urls import path
from . import views

urlpatterns = [
    path("", views.home),
    path("lenovo/", views.lenovo),
    path("msi/", views.msi),
    path("acer/", views.acer),
    path("dell/", views.dell),
]