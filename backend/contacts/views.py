from rest_framework import viewsets, status
from rest_framework.response import Response
from django.db.models import Q
from .models import Contact
from .serializers import ContactSerializer
 
 
class ContactViewSet(viewsets.ModelViewSet):
    """
    ViewSet qui gère automatiquement toutes les opérations CRUD :
    - GET    /api/contacts/        → liste tous les contacts
    - POST   /api/contacts/        → crée un nouveau contact
    - GET    /api/contacts/{id}/   → récupère un contact
    - PUT    /api/contacts/{id}/   → modifie un contact (tous les champs)
    - PATCH  /api/contacts/{id}/   → modifie partiellement un contact
    - DELETE /api/contacts/{id}/   → supprime un contact
    """
    serializer_class = ContactSerializer
 
    def get_queryset(self):
        queryset = Contact.objects.all()
        # Recherche par nom, prénom ou email
        search = self.request.query_params.get('search', None)
        if search:
            queryset = queryset.filter(
                Q(nom__icontains=search) |
                Q(prenom__icontains=search) |
                Q(email__icontains=search)
            )
        return queryset
 
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
 
    def update(self, request, *args, **kwargs):
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
 
    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        self.perform_destroy(instance)
        return Response(
            {"message": "Contact supprimé avec succès."},
            status=status.HTTP_200_OK
        )