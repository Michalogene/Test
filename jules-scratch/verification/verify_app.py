from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context()
    page = context.new_page()

    # Navigate to the app
    page.goto("http://192.168.0.2:8081")

    # Wait for the onboarding screen to load and take a screenshot
    page.wait_for_selector('text="Welcome to EarthPulse"')
    page.screenshot(path="jules-scratch/verification/onboarding_screen.png")

    # Click the "Always Allow" button
    page.get_by_role("button", name="Always Allow").click()

    # Wait for the dashboard screen to load and take a screenshot
    page.wait_for_selector('text="Your Earth"')
    page.screenshot(path="jules-scratch/verification/dashboard_screen.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
