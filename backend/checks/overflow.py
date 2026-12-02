# ページの横方向のはみ出し（横スクロール）を検査する

def check_overflow(page):
    scroll_width = page.evaluate("document.documentElement.scrollWidth")
    client_width = page.evaluate("document.documentElement.clientWidth")
    has_overflow = scroll_width > client_width

    return {
        "has_overflow": has_overflow,
        "scroll_width": scroll_width,
        "client_width": client_width
    }