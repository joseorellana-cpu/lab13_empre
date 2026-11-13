"""Vistas DRF para el recurso Producto."""
from rest_framework import viewsets

from .models import Producto
from .serializers import ProductoSerializer


class ProductoViewSet(viewsets.ModelViewSet):
    """CRUD completo del recurso Producto (listar, crear, eliminar, actualizar)."""

    queryset = Producto.objects.all()
    serializer_class = ProductoSerializer
