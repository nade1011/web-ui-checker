# Playwrightでブラウザとページを準備し、
# checks内の各UI検査を実行する全体管理

from playwright.sync_api import sync_playwright
from backend.checks.overflow import check_overflow
from backend.checks.broken_images import check_broken_images

def check_ui(url: str):
     with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.goto(url, wait_until="domcontentloaded")

        overflow_result = check_overflow(page)
        broken_images_result = check_broken_images(page)
        

        result = {
            "status": "pass",
            "url": url,
            "overflow_check": overflow_result,
            "broken_images_check": broken_images_result
        }
        browser.close()
        return result