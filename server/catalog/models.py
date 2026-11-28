"""Catalog of the store: categories and the products that belong to them."""
from decimal import Decimal

from django.core.validators import MinValueValidator
from django.db import models


class Category(models.Model):
    """A group of products shown as a filter in the catalog."""

    name = models.CharField("nombre", max_length=80, unique=True)
    description = models.TextField("descripción", blank=True)

    class Meta:
        ordering = ["name"]
        verbose_name = "categoría"
        verbose_name_plural = "categorías"

    def __str__(self):
        return self.name


class Product(models.Model):
    """A product of the catalog. Every product belongs to exactly one category."""

    category = models.ForeignKey(Category, on_delete=models.PROTECT, related_name="products", verbose_name="categoría")
    name = models.CharField("nombre", max_length=120)
    description = models.TextField("descripción", blank=True)
    price = models.DecimalField("precio", max_digits=10, decimal_places=2, validators=[MinValueValidator(Decimal("0"))])
    stock = models.PositiveIntegerField("existencias", default=0)
    image = models.ImageField("imagen", upload_to="products/", blank=True)
    created_at = models.DateTimeField("creado", auto_now_add=True)
    updated_at = models.DateTimeField("actualizado", auto_now=True)

    class Meta:
        ordering = ["name"]
        verbose_name = "producto"
        verbose_name_plural = "productos"

    def __str__(self):
        return f"{self.name} ({self.category})"
