from django.urls import path
from . import views

urlpatterns = [
    path("", views.home),
    path("razer/", views.razer),
    path("gigabyte/", views.gigabyte),
    path("framework/", views.framework),
    path("alienware/", views.alienware),
]