from django.urls import path
from .views import BookingView, CreateOrderView

urlpatterns = [
    path('bookings/', BookingView.as_view(), name='booking'),
    path('create-order/', CreateOrderView.as_view(), name='create-order'),
]