from django.contrib import admin
from .models import Contact
 
 
@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    list_display = ['prenom', 'nom', 'email', 'telephone', 'created_at']
    search_fields = ['prenom', 'nom', 'email']
    list_filter = ['created_at']
 