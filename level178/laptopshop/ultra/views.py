from django.http import HttpResponse

def home(request):
    return HttpResponse("""
    <h1>Ultra</h1>
    <ul>
        <li><a href="/ultra/asus/">Asus</a></li>
        <li><a href="/ultra/huawei/">Huawei</a></li>
        <li><a href="/ultra/lg/">LG</a></li>
        <li><a href="/ultra/microsoft/">Microsoft</a></li>
    </ul>
    """)

def asus(request):
    return HttpResponse("ASUS Zenbook 14 - OLED Display")

def huawei(request):
    return HttpResponse("Huawei MateBook X Pro - 14.2-inch Display")

def lg(request):
    return HttpResponse("LG Gram 16 - Lightweight Laptop")

def microsoft(request):
    return HttpResponse("Microsoft Surface Laptop - Touchscreen")