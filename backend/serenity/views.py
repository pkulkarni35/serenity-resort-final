from django.http import HttpResponse

def home(request):
    return HttpResponse("Serenity Resort API is running.")