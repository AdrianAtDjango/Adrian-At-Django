from django.db import models
from ckeditor_uploader.fields import RichTextUploadingField

class Post(models.Model):
    title = models.CharField(max_length=200)
    summary = models.TextField(max_length=300)
    content = RichTextUploadingField()
    cover_image = models.ImageField(upload_to="noticias/")
    post_date = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.title
