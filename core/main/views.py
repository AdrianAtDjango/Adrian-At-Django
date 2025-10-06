from django.shortcuts import render, get_object_or_404
from .models import Post

def dashboard_page(request):
    return render(request, 'layout.html')

def posts_page(request):
    posts = Post.objects.all()

    context = {'posts': posts}
    return render(request, '', context)

def read_post(request, id):
    post = get_object_or_404(Post, id=id)

    context = {'post': post}
    return render(request, '', context)