from django.db import models

class Booking(models.Model):
    name = models.CharField(max_length=100)
    check_in = models.DateField()
    room_type = models.CharField(max_length=50)
    created_at = models.DateTimeField(auto_now_add=True)  # ✅ Add this line

    def __str__(self):
        return f"{self.name} - {self.room_type} ({self.check_in})"
