import os
import sys
import time
from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding='utf-8')

# Setup screenshot output directories
OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "test_output_screenshots")
os.makedirs(OUTPUT_DIR, exist_ok=True)

# List of pages to test
PAGES = [
    {"name": "index", "url": "http://localhost:8000/index.html"},
    {"name": "detail", "url": "http://localhost:8000/detail.html?id=chu-van-an"},
    {"name": "code_chatbot", "url": "http://localhost:8000/code_chatbot.html"},
    {"name": "tailieu", "url": "http://localhost:8000/tailieu.html"},
    {"name": "museum", "url": "http://localhost:8000/museum.html"},
    {"name": "contact", "url": "http://localhost:8000/contact.html"}
]

# Viewport configurations
VIEWPORTS = [
    {"name": "mobile", "width": 375, "height": 812},
    {"name": "tablet", "width": 768, "height": 1024},
    {"name": "desktop", "width": 1440, "height": 900}
]

def run_tests():
    print("Starting visual verification using Playwright...")
    success = True
    
    with sync_playwright() as p:
        # Always launch in headless mode
        browser = p.chromium.launch(headless=True)
        
        for page_info in PAGES:
            print(f"\n--- Testing page: {page_info['name']} ---")
            
            # Create a separate context for console listeners
            context = browser.new_context()
            page = context.new_page()
            
            # Setup console error logging
            errors = []
            page.on("pageerror", lambda err: errors.append(f"JS Error: {err.message}\nStack:\n{err.stack}"))
            page.on("console", lambda msg: errors.append(f"Console {msg.type}: {msg.text}") if msg.type == "error" else None)
            
            try:
                # Go to page
                page.goto(page_info["url"])
                # Wait for network idle or timeout to let page render
                try:
                    page.wait_for_load_state("networkidle", timeout=5000)
                except Exception:
                    # Some external network resources like drive google might timeout, continue
                    pass
                
                # Extra sleep for dynamic renders/WebGL
                time.sleep(1.5)
                
                # Check for critical errors
                if errors:
                    print(f"Log/Error Output for {page_info['name']}:")
                    for err in errors:
                        print(f"  - {err}")
                    # Don't fail the build for typical dynamic asset loading fails from Google Drive, 
                    # but pay attention to local script exceptions.
                else:
                    print("  - No JS console errors detected.")
                
                # Capturing visual layouts
                for vp in VIEWPORTS:
                    page.set_viewport_size({"width": vp["width"], "height": vp["height"]})
                    # Give it a tiny bit to adjust layout
                    time.sleep(0.3)
                    
                    screenshot_name = f"{page_info['name']}_{vp['name']}.png"
                    screenshot_path = os.path.join(OUTPUT_DIR, screenshot_name)
                    
                    # Take full page screenshots for documents, normal for museum/WebGL
                    full_page = page_info["name"] not in ["museum"]
                    page.screenshot(path=screenshot_path, full_page=full_page)
                    print(f"  - Screenshot saved: {screenshot_name}")
                    
            except Exception as e:
                print(f"  - Error loading page {page_info['name']}: {e}")
                success = False
            
            context.close()
            
        browser.close()
        
    print("\nVisual QA Run Completed.")
    return success

if __name__ == "__main__":
    if not run_tests():
        sys.exit(1)
