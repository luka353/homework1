from django.http import HttpResponse

def home(request):
    return HttpResponse("""
    <h1>Zoomer</h1>
    <ul>
        <li><a href="/zoomer/lenovo/">Lenovo</a></li>
        <li><a href="/zoomer/msi/">MSI</a></li>
        <li><a href="/zoomer/acer/">Acer</a></li>
        <li><a href="/zoomer/dell/">Dell</a></li>
    </ul>
    """)

def lenovo(request):
    return HttpResponse("Lenovo ThinkPad X1 Carbon - Intel Core Ultra, 32GB RAM")

def msi(request):
    return HttpResponse("MSI Stealth - Intel Core i9, RTX 4080")

def acer(request):
    return HttpResponse("Acer Swift Go - Intel Core Ultra 5, 16GB RAM")

def dell(request):
    return HttpResponse("Dell XPS 13 - Premium Ultrabook")