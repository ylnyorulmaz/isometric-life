"""Inject browser failures into an isolated profile after npm run build."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / "index.html").as_uri()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM"),
                                 args=["--enable-unsafe-swiftshader"])

    def open_game(script, state):
        page = browser.new_page(viewport={"width": 820, "height": 1180})
        page.on("pageerror", lambda e: print("page error", e))
        page.add_init_script(script)
        page.goto(url)
        page.wait_for_selector("#arrival." + state, state="attached", timeout=60000)
        return page

    page = open_game("HTMLCanvasElement.prototype.getContext = () => null", "fatal")
    assert "3D" in page.inner_text("#arrival")
    assert not page.evaluate("sudeLog().some(e=>e.event==='Oyun hazır')")
    page.close()
    print("WebGL startup failure OK")
    page = open_game("""IDBObjectStore.prototype.get = () => {
        throw new DOMException('read failure','UnknownError')
    }""", "fatal")
    assert "yüklenemedi" in page.inner_text("#arrival")
    page.close()
    print("IndexedDB read failure OK")
    page = open_game("""window.writes=0;
        const put=IDBObjectStore.prototype.put;
        IDBObjectStore.prototype.put=function(...args){
          if (++writes===1) throw new DOMException('quota','QuotaExceededError');
          return put.apply(this,args);
        };""", "ready")
    page.wait_for_function("sudeLog().some(e=>e.event==='Kayıt yeniden çalışıyor')", timeout=60000)
    assert page.inner_text("#save-warning") == ""
    print("Autosave recovery OK")
    count = page.evaluate("""() => {
        document.querySelector('body > canvas[data-engine]').dispatchEvent(new Event('webglcontextlost'));
        return writes
    }""")
    page.wait_for_selector("#arrival.fatal", timeout=30000)
    page.evaluate("window.dispatchEvent(new Event('pagehide'))")
    page.wait_for_timeout(3500)
    assert page.evaluate("writes") == count
    print("Fatal interruption freezes saves OK")
    browser.close()
