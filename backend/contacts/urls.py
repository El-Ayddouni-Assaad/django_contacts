from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ContactViewSet
 
# Le Router génère automatiquement toutes les URLs CRUD
router = DefaultRouter()
router.register(r'contacts', ContactViewSet, basename='contact')
 
urlpatterns = [
    path('', include(router.urls)),
]
 