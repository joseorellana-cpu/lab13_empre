"""Loads the sample catalog: 3 categories and 9 products, each with a generated image.

    python manage.py seed_catalog          # creates what is missing (idempotent)
    python manage.py seed_catalog --reset  # deletes the catalog first

The same data can be entered by hand in the admin (/admin/catalog/); this command makes it reproducible.
"""
from decimal import Decimal
from io import BytesIO

from django.core.files.base import ContentFile
from django.core.management.base import BaseCommand
from django.utils.text import slugify
from PIL import Image, ImageDraw, ImageFont

from catalog.models import Category, Product

CATEGORIES = {
    "Electrónica": ("Equipos y accesorios para estudiar y trabajar.", (37, 99, 235)),
    "Hogar": ("Artículos para la casa y la cocina.", (22, 163, 74)),
    "Libros": ("Libros técnicos de programación y desarrollo web.", (217, 119, 6)),
}

PRODUCTS = [
    ("Electrónica", "Audífonos inalámbricos", "Bluetooth 5.3, 30 horas de batería.", "149.90", 12),
    ("Electrónica", "Teclado mecánico", "Switches rojos, distribución en español.", "219.00", 7),
    ("Electrónica", "Mouse ergonómico", "Inalámbrico, 6 botones, 1600 DPI.", "79.50", 20),
    ("Hogar", "Cafetera de goteo", "1,2 litros, apagado automático.", "129.00", 5),
    ("Hogar", "Lámpara de escritorio LED", "Tres tonos de luz, brazo flexible.", "89.90", 9),
    ("Hogar", "Set de tazas de cerámica", "Cuatro tazas de 350 ml.", "45.00", 15),
    ("Libros", "Django para profesionales", "Proyectos web con Django 5 y DRF.", "98.00", 6),
    ("Libros", "React desde cero", "Componentes, hooks y consumo de APIs.", "85.00", 8),
    ("Libros", "Patrones de diseño", "Soluciones clásicas aplicadas a JavaScript.", "110.00", 1),
]


def make_image(title, category, color):
    """A 600x400 PNG with the product name: enough to see the catalog with images."""
    image = Image.new("RGB", (600, 400), color)
    draw = ImageDraw.Draw(image)
    for i in range(0, 400, 8):
        shade = tuple(min(255, c + i // 8) for c in color)
        draw.line([(0, i), (600, i)], fill=shade, width=8)
    try:
        big = ImageFont.truetype("arial.ttf", 40)
        small = ImageFont.truetype("arial.ttf", 24)
    except OSError:
        big = small = ImageFont.load_default()
    draw.text((300, 180), title, fill="white", font=big, anchor="mm")
    draw.text((300, 240), category, fill=(255, 255, 255), font=small, anchor="mm")
    buffer = BytesIO()
    image.save(buffer, format="PNG")
    return ContentFile(buffer.getvalue())


class Command(BaseCommand):
    help = "Carga 3 categorías y 9 productos de ejemplo, cada uno con imagen."

    def add_arguments(self, parser):
        parser.add_argument("--reset", action="store_true", help="Borra el catálogo antes de cargarlo.")

    def handle(self, *args, **options):
        if options["reset"]:
            Product.objects.all().delete()
            Category.objects.all().delete()

        categories = {}
        for name, (description, _color) in CATEGORIES.items():
            categories[name], _ = Category.objects.get_or_create(name=name, defaults={"description": description})

        created = 0
        for category_name, name, description, price, stock in PRODUCTS:
            if Product.objects.filter(name=name).exists():
                continue
            product = Product(
                category=categories[category_name],
                name=name,
                description=description,
                price=Decimal(price),
                stock=stock,
            )
            slug = slugify(name)
            product.image.save(f"{slug}.png", make_image(name, category_name, CATEGORIES[category_name][1]), save=False)
            product.save()
            created += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Catálogo listo: {Category.objects.count()} categorías y {Product.objects.count()} productos "
                f"({created} nuevos)."
            )
        )
