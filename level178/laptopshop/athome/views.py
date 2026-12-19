from django.http import HttpResponse

def home(request):
    return HttpResponse("""
    <h1>AtHome</h1>
    <ul>
        <li><a href="/athome/razer/">Razer</a></li>
        <li><a href="/athome/gigabyte/">Gigabyte</a></li>
        <li><a href="/athome/framework/">Framework</a></li>
        <li><a href="/athome/alienware/">Alienware</a></li>
    </ul>
    """)

def razer(request):
    return HttpResponse("Razer Blade 16 - RTX Graphics")

def gigabyte(request):
    return HttpResponse("Gigabyte AORUS - Gaming Laptop")

def framework(request):
    return HttpResponse("Framework Laptop - Modular and Repairable")

def alienware(request):
    return HttpResponse("Alienware m18 - High Performance Gaming Laptop")