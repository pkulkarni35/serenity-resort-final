from django.db import models

class Booking(models.Model):
    name = models.CharField(max_length=100)
    check_in = models.DateField()
    room_type = models.CharField(max_length=100)
    activities = models.TextField()
    payment_id = models.CharField(max_length=100, blank=True, null=True)  # 🔁 Add this line

    def __str__(self):
        return f"{self.name} - {self.check_in}"
