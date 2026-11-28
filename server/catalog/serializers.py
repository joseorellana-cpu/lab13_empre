"""Serializers of the catalog.

The product nests its category (read): one request gives the screen everything it needs (name, price, image AND
the category's name and description), with no second request per product. To write, the client sends only the
category id in `category_id`.
"""
from rest_framework import serializers

from .models import Category, Product


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "description"]


class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(),
        source="category",
        write_only=True,
        error_messages={
            "required": "Elige una categoría.",
            "null": "Elige una categoría.",
            "does_not_exist": "La categoría no existe.",
            "incorrect_type": "Elige una categoría.",
        },
    )
    image = serializers.ImageField(required=False, allow_null=True)

    class Meta:
        model = Product
        fields = ["id", "name", "description", "price", "stock", "image", "category", "category_id", "updated_at"]
        read_only_fields = ["id", "updated_at"]
        extra_kwargs = {
            "name": {"error_messages": {"blank": "El nombre es obligatorio."}},
            "price": {"error_messages": {"invalid": "El precio debe ser un número."}},
        }

    def validate_name(self, value):
        value = value.strip()
        if not value:
            raise serializers.ValidationError("El nombre es obligatorio.")
        return value

    def validate_price(self, value):
        if value < 0:
            raise serializers.ValidationError("El precio no puede ser negativo.")
        return value
