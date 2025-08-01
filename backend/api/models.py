from django.db import models

class Booking(models.Model):
    name = models.CharField(max_length=100)
    check_in = models.DateField()
    room_type = models.CharField(max_length=50)
    activities = models.CharField(max_length=255, blank=True)

    # ✅ Add this line
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.check_in}"
