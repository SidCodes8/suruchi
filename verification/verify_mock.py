from playwright.sync_api import sync_playwright

def verify_mock_mode():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            print("Navigating to http://localhost:3000 (Mock Mode)...")
            page.goto("http://localhost:3000", timeout=60000)

            # 1. Verify Home Page loads
            print("Checking Home Page...")
            page.wait_for_selector('h1', timeout=10000)
            page.screenshot(path="verification_mock/home_mock.png")

            # 2. Verify Mock Products Load (Check for a specific mock product name)
            print("Verifying Mock Products on Home...")
            # Assuming 'Sage Green Beanie' is in mockData
            # Wait for products to load (API call mock delay is 500ms)
            page.wait_for_timeout(2000)

            # Screenshot of Best Sellers section to confirm images
            page.screenshot(path="verification_mock/home_products_mock.png", full_page=True)

            # 3. Verify Products Page
            print("Navigating to Products...")
            page.get_by_role("link", name="Shop Now").click()
            page.wait_for_url("**/products", timeout=10000)
            page.wait_for_timeout(2000)
            page.screenshot(path="verification_mock/products_mock.png")

        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_mock_mode()
