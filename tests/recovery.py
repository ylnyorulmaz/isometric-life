"""Exercise the shipped UI in a disposable browser profile, never the player's."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = os.environ.get("SUDE_URL", (Path(__file__).resolve().parents[1] / "index.html").as_uri())


def journal(page):
    page.wait_for_selector("#arrival.ready", state="attached", timeout=60000)
    page.keyboard.press("j")
    page.wait_for_selector("#entry")


def write(page, text):
    page.fill("#entry", text)
    page.wait_for_function("document.querySelector('#journal output').innerText.includes('Kaydedildi')")


def panel(page):
    page.click("#journal-close")
    page.click("#menu-button")
    page.click("#show-recovery")


def restore(page):
    with page.expect_navigation():
        page.click("#apply-save")
    journal(page)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM"),
                                 args=["--enable-unsafe-swiftshader"])
    ctx = browser.new_context(viewport={"width": 820, "height": 640})
    a = ctx.new_page()
    response = a.goto(url)
    assert response.ok, response.status
    journal(a)
    write(a, "Birinci sayfa")
    b = ctx.new_page()
    b.goto(url)
    b.wait_for_selector("#arrival:has-text('başka bir sekmede')")
    a.bring_to_front()
    write(a, "Son not")
    a.close()
    b.bring_to_front()
    journal(b)
    assert b.input_value("#entry") == "Son not"
    print("Tab handoff OK")
    panel(b)
    with b.expect_download() as download:
        b.click("#export-save")
    backup = download.value.path().read_bytes()
    b.set_input_files("#recovery input", {
        "name": "bad.json", "mimeType": "application/json", "buffer": b"{}"
    })
    b.wait_for_selector("#recovery output:has-text('Geçersiz')")
    assert not b.is_visible("#apply-save")
    b.click("#close-save")
    b.keyboard.press("j")
    write(b, "Yeni not")
    panel(b)
    b.set_input_files("#recovery input", {
        "name": "test.json", "mimeType": "application/json", "buffer": backup
    })
    restore(b)
    assert b.input_value("#entry") == "Son not"
    print("Export, invalid file rejection, import and reload OK")
    panel(b)
    b.click("#recovery button:has-text('Yükleme öncesi')")
    restore(b)
    assert b.input_value("#entry") == "Yeni not"
    print("Rollback OK")
    browser.close()
