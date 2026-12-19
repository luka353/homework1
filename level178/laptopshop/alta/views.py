from django.http import HttpResponse

def home(request):
    return HttpResponse("""
    <h1>Alta</h1>
    <ul>
        <li><a href="/alta/hp/">HP</a></li>
        <li><a href="/alta/rog/">ROG</a></li>
        <li><a href="/alta/samsung/">Samsung</a></li>
        <li><a href="/alta/apple/">Apple</a></li>
    </ul>
    """)

def hp(request):
    return HttpResponse("HP Laptop - Intel Core i7, 16GB RAM, 512GB SSD")

def rog(request):
    return HttpResponse("ASUS ROG - Ryzen 9, RTX 4070, 32GB RAM")

def samsung(request):
    return HttpResponse("Samsung Galaxy Book - AMOLED Display, Intel Core Ultra")

def apple(request):
    return HttpResponse("MacBook Air M3 - Apple M3 Chip, 16GB RAM")