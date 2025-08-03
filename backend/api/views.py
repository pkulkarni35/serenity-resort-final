# api/views.py

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings
import razorpay

# ✅ Razorpay Order Creation View
class CreateOrderView(APIView):
    def post(self, request):
        try:
            client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_SECRET))
            data = {
                "amount": 50000,  # Amount in paise (₹500)
                "currency": "INR",
                "payment_capture": 1
            }
            order = client.order.create(data=data)
            return Response(order, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

# ✅ Booking View
class BookingView(APIView):
    def post(self, request):
        try:
            name = request.data.get('name')
            date = request.data.get('date')
            accommodation = request.data.get('accommodation')
            activities = request.data.get('activities', [])

            # Log booking for now (or save to DB later)
            print("📩 Booking Received:")
            print("  - Name:", name)
            print("  - Date:", date)
            print("  - Accommodation:", accommodation)
            print("  - Activities:", activities)

            return Response({"message": "Booking successful!"}, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
