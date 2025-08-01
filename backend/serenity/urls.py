from django.contrib import admin
from django.urls import path, include
from .views import home  # 👈 import the view

urlpatterns = [
    path('', home),  # 👈 map root URL to home view
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
]
