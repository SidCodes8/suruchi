from playwright.sync_api import sync_playwright

def verify_homepage():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            print("Navigating to http://localhost:3000...")
            page.goto("http://localhost:3000", timeout=60000)

            print("Checking title...")
            page.wait_for_selector('h1', timeout=10000)

            # Screenshot of Hero Section
            print("Taking screenshot of Home Page...")
            page.screenshot(path="verification/home_page.png", full_page=True)
            print("Home Page Screenshot taken.")

            # Click on Products
            print("Navigating to Products...")
            page.get_by_role("link", name="Shop Now").click()
            page.wait_for_url("**/products", timeout=10000)

            # Screenshot of Products Page
            print("Taking screenshot of Products Page...")
            page.screenshot(path="verification/products_page.png")
            print("Products Page Screenshot taken.")

            # Click on Custom Order
            print("Navigating to Custom Order...")
            page.get_by_role("link", name="Custom Order", exact=True).click()
            page.wait_for_url("**/custom-order", timeout=10000)

            # Screenshot of Custom Order Page
            print("Taking screenshot of Custom Order Page...")
            page.screenshot(path="verification/custom_order_page.png")
            print("Custom Order Page Screenshot taken.")

        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_homepage()
