"""Admin of the catalog: listings with filters and search."""
from django.contrib import admin
from django.db.models import Count
from django.utils.html import format_html

from .models import Category, Product


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ["name", "description", "product_count"]
    search_fields = ["name"]

    def get_queryset(self, request):
        return super().get_queryset(request).annotate(_product_count=Count("products"))

    @admin.display(description="productos", ordering="_product_count")
    def product_count(self, obj):
        return obj._product_count


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ["thumbnail", "name", "category", "price", "stock", "updated_at"]
    list_display_links = ["thumbnail", "name"]
    list_filter = ["category", "updated_at"]
    list_editable = ["price", "stock"]
    search_fields = ["name", "description"]
    list_select_related = ["category"]

    @admin.display(description="imagen")
    def thumbnail(self, obj):
        if not obj.image:
            return "—"
        return format_html('<img src="{}" style="height:40px;border-radius:4px">', obj.image.url)
