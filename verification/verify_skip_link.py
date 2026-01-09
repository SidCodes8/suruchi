from playwright.sync_api import sync_playwright

def verify_skip_link():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Navigate to the home page
        page.goto("http://localhost:3000")

        # Press Tab to focus the skip link
        page.keyboard.press("Tab")

        # Verify the skip link is focused and visible
        skip_link = page.locator("a", has_text="Skip to content")

        # Take a screenshot while the link is focused
        page.screenshot(path="verification/skip_link_focused.png")

        # Verify it points to #main-content
        href = skip_link.get_attribute("href")
        print(f"Skip link href: {href}")

        browser.close()

if __name__ == "__main__":
    verify_skip_link()
