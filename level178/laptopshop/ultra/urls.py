from django.urls import path
from . import views

urlpatterns = [
    path("", views.home),
    path("asus/", views.asus),
    path("huawei/", views.huawei),
    path("lg/", views.lg),
    path("microsoft/", views.microsoft),
]