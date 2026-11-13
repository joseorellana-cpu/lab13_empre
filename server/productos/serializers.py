"""Serializadores DRF para Producto."""
from rest_framework import serializers

from .models import Producto


class ProductoSerializer(serializers.ModelSerializer):
    nombre = serializers.CharField(
        max_length=120,
        allow_blank=True,
        error_messages={
            "required": "El campo nombre es obligatorio",
            "blank": "El campo nombre es obligatorio",
        },
    )
    precio = serializers.DecimalField(
        max_digits=10,
        decimal_places=2,
        error_messages={
            "required": "El campo precio es obligatorio",
            "invalid": "El precio debe ser un numero valido",
        },
    )

    class Meta:
        model = Producto
        fields = ["id", "nombre", "descripcion", "precio", "creado_en", "actualizado_en"]
        read_only_fields = ["id", "creado_en", "actualizado_en"]

    def validate_nombre(self, value):
        if not value or not value.strip():
            raise serializers.ValidationError("El campo nombre es obligatorio")
        return value.strip()

    def validate_precio(self, value):
        if value is None or value < 0:
            raise serializers.ValidationError("El precio debe ser mayor o igual a cero")
        return value

    def validate_precio(self, value):
        if value is None or value < 0:
            raise serializers.ValidationError("El precio debe ser mayor o igual a cero")
        return value
