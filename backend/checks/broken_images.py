
def check_broken_images(page):
    images = page.locator("img")
    image_count = images.count()

    broken_images = []

    for i in range(image_count):
        image = images.nth(i)

        src = image.get_attribute("src")
        natural_width = image.evaluate("img => img.naturalWidth")

        if natural_width == 0:
            broken_images.append(src)

    return {
        "has_broken_images": len(broken_images) > 0,
        "broken_images": broken_images,
        "image_count": image_count
    }