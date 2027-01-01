"""Smoke test a local build. Do not submit customer data or follow WhatsApp links."""
import os
import sys
from playwright.sync_api import sync_playwright, expect


def check(engine):
    options = {}
    if engine.name == "chromium" and os.getenv("CHROMIUM_PATH"):
        options["executable_path"] = os.environ["CHROMIUM_PATH"]
    browser = engine.launch(**options)
    try:
        page = browser.new_page(base_url="http://127.0.0.1:3000",
                                viewport={"width": 360, "height": 780},
                                reduced_motion="reduce")
        page.goto("/")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        menu = page.get_by_role("button", name="Menu", exact=True)
        menu.press("Enter")
        expect(page.locator("#navigation")).to_be_visible()
        page.keyboard.press("Escape")
        expect(menu).to_be_focused()
        expect(menu).to_have_attribute("aria-expanded", "false")

        page.goto("/contact/#booking")
        page.locator('select[name=item]').select_option(label="Suit")
        expect(page.locator('#booking a[href*="wa.me"]')).to_have_count(2)
        page.get_by_role("button", name="Request a fitting").first.click()
        expect(page.locator('input[name=person]')).to_be_visible()
        assert not page.locator("#booking form").evaluate("form => form.checkValidity()")

        page.set_viewport_size({"width": 1366, "height": 900})
        page.goto("/gallery/")
        opener = page.locator(".masonry article button").first
        opener.press("Enter")
        expect(page.locator("dialog")).to_be_visible()
        page.keyboard.press("Escape")
        expect(opener).to_be_focused()
        print(engine.name, "PASS")
    finally:
        browser.close()


with sync_playwright() as playwright:
    for name in sys.argv[1:] or ["chromium", "webkit", "firefox"]:
        check(getattr(playwright, name))
