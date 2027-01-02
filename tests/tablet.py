"""Optional Chromium feature checks. Run after npm run build with Python Playwright."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

URL = (Path(__file__).resolve().parents[1] / 'index.html').as_uri()
# iPad 9th gen, iPad mini, iPad Air, iPad Pro 11 and 12.9, Samsung Galaxy Tab 16:10 sizes, a small
# Android tablet and one phone, in both orientations (CSS pixels).
SIZES = [(768,1024),(1024,768),(744,1133),(1133,744),(820,1180),(1180,820),(834,1194),(1194,834),
         (1024,1366),(1366,1024),(800,1280),(1280,800),(600,960),(960,600),(390,844),(844,390)]

def layout(page):
    # The camera and time controls must remain tappable after orientation changes.
    for w,h in SIZES:
        page.set_viewport_size(dict(width=w,height=h))
        print(w,h,page.evaluate("[innerWidth,document.documentElement.clientWidth]"))
        page.wait_for_function("w => innerWidth === w",arg=w,timeout=6000)
        # Let the guide ResizeObserver place its panel before hit testing.
        page.evaluate("() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done(true))))")
        failures = page.evaluate("""() => {
          const bad = [];
          const controls = document.querySelectorAll('#menu-button, #decorate-toggle, nav button, #open-journal, #view-tools button, #speed button, #needs button, #who');
          for(const b of controls){
            const r=b.getBoundingClientRect();
            if(!r.width)continue;
            const hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
            if(!b.contains(hit)||r.left<0||r.right>innerWidth||r.bottom>innerHeight||
              (innerWidth>=580&&(r.height<44||r.width<44)))bad.push(b.id||b.textContent);
          }
          return bad;
        }""")
        assert not failures,(w,h,failures)
    print('Layouts passed',SIZES)

def pinch(page):
    session = page.context.new_cdp_session(page)
    def send(kind, points):
        session.send("Input.dispatchTouchEvent",dict(type=kind,touchPoints=[
            dict(x=x,y=240,id=i) for i,x in enumerate(points)]))
    send('touchStart',[431,529])
    send('touchMove',[410,550])
    send('touchMove',[390,570])
    send('touchEnd',[])
    session.detach()

def run_tap(page):
    # A tap walks, a newer tap replaces that walk and a double tap runs.
    page.tap("[data-speed=pause]")
    vp=page.viewport_size
    steps=page.locator('#steps button')
    for fx,fy in [(0.5,0.55),(0.45,0.6),(0.55,0.5),(0.4,0.45),(0.6,0.62),(0.35,0.6)]:
        x,y=vp['width']*fx,vp['height']*fy
        page.touchscreen.tap(x,y)
        page.wait_for_timeout(500)
        if steps.count()!=1 or 'Yürü' not in steps.first.inner_text():
            if page.locator('#cancel').is_visible():
                page.tap('#cancel')
            continue
        page.touchscreen.tap(x+36,y+18)
        page.wait_for_timeout(500)
        expect(steps).to_have_count(1)
        page.touchscreen.tap(x,y)
        page.touchscreen.tap(x,y)
        expect(steps).to_have_count(1)
        expect(steps.first).to_contain_text('Koş')
        print('Double tap run passed')
        return
    raise AssertionError('no walkable spot to tap')

def focus(page):
    # Odak lists every Sude; a tap focuses the camera and closes the list.
    roster=page.locator('#roster button')
    page.tap('#focus-menu')
    expect(page.locator('#roster')).to_be_visible()
    assert roster.count()>=1
    name=roster.first.inner_text()
    roster.first.tap()
    expect(page.locator('#roster')).to_be_hidden()
    expect(page.locator('#focus-menu')).to_have_attribute('aria-expanded','false')
    picker=page.get_by_role("combobox", name="Kontrol edilen Sude")
    expect(picker.locator('option:checked')).to_have_text(name)
    # Switch from the needs panel and confirm the original Odak menu agrees.
    assert picker.locator("option").count() >= 2
    other=picker.locator("option").nth(1).inner_text()
    picker.select_option(index=1)
    page.tap('#focus-menu')
    expect(page.locator('#roster [aria-current]')).to_have_text(other)
    roster.first.tap()
    expect(picker.locator("option:checked")).to_have_text(name)
    expect(page.locator('#traits-summary')).to_contain_text(' · ')
    page.tap('#follow')
    expect(page.locator('#follow')).to_have_attribute('aria-pressed','true')
    page.tap('#follow')
    print('Sude focus passed')

def pet_notice(browser):
    # Use the shipped layout without the game timer clearing the notice mid-test.
    page=browser.new_page(has_touch=True)
    page.set_content((Path(__file__).resolve().parents[1]/'index.html').read_text().split('<script src="./avlu.js"')[0])
    page.evaluate("""() => {
      document.querySelector('#arrival').remove();
      const actions = document.querySelector('#actions');
      actions.hidden = false;
      document.querySelector("#cancel").hidden = false;
      for (const label of ['Sev · 6 sn','Başını okşa · 10 sn','Oyna · 1 dk','Uzun oyna · 2 dk',
                           'Tüylerini tara · 14 sn','Pati vermeyi öğret · 20 sn','Oyun maratonu · 3 dk','Evden çıkar']) {
        const button = document.createElement('button');
        button.textContent = label;
        actions.append(button);
      }
      document.querySelector('#cat-note').textContent = 'Tarçın · Favorisi kanepe · 99 uyku · Oyuncu';
    }""")
    for width,height in [(1040,768),(1366,768),(768,1024),(600,960),(390,844),(844,390)]:
        page.set_viewport_size(dict(width=width,height=height))
        for queued in (False, True):
            failures=page.evaluate("""queued => {
              document.querySelector('#plan').hidden = !queued;
              const note = document.querySelector('#cat-note').getBoundingClientRect();
              const task = document.querySelector('#task').getBoundingClientRect();
              const bad = [];
              if (!note.height || note.bottom > task.top || note.top < 0 || note.left < 0 || note.right > innerWidth)
                bad.push('notice');
              for (const b of document.querySelectorAll('#actions button')) {
                b.scrollIntoView({block:'nearest'});
                const r = b.getBoundingClientRect();
                if (document.elementFromPoint(r.x+r.width/2,r.y+r.height/2) !== b) bad.push(b.textContent);
              }
              return bad;
            }""", queued)
            assert not failures,(width,height,queued,failures)
    page.close()
    print('Pet notice layout passed')

def check(p):
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader'])
    pet_notice(browser)
    page=browser.new_page(has_touch=True,is_mobile=True,viewport=dict(width=768,height=1024))
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(URL)
    page.wait_for_selector("#menu-button")
    page.tap("[data-speed=pause]")
    layout(page)
    page.set_viewport_size(dict(width=1366,height=768))
    expect(page.locator("#welcome")).to_be_visible()
    # A care menu identifies the selected person and pet; closing only the
    # menu must not clear a previously queued order.
    page.tap("#focus-menu")
    pet=page.locator('#roster button[title$="bakım menüsü"]').first
    expect(pet).to_be_visible()
    pet.tap()
    expect(page.locator("#action-context")).to_contain_text("Bağ:")
    expect(page.locator("#actions button").first).to_contain_text("Sev")
    page.locator("#actions button").first.tap()
    expect(page.locator("#steps button")).to_have_count(1)
    page.tap("#focus-menu")
    page.locator('#roster button[title$="bakım menüsü"]').first.tap()
    page.tap("#close-actions")
    expect(page.locator("#actions")).to_be_hidden()
    expect(page.locator("#steps button")).to_have_count(1)
    page.tap("#clear-plan")
    expect(page.locator("#steps button")).to_have_count(0)
    page.tap("#menu-button")
    page.tap("#socialize")
    page.locator("#relation").select_option("mother")
    expect(page.locator("#connections")).to_contain_text("Çocuk")
    page.locator("#relation").select_option("friend")
    expect(page.locator("#connections")).to_contain_text("Arkadaş")
    page.tap("#social-close")
    page.tap("#guide-job")
    expect(page.locator("#account")).to_be_visible()
    page.tap("#account form button")
    page.tap("#guide-map")
    expect(page.locator("#neighborhood")).to_be_visible()
    page.tap("#neighborhood form button")
    page.tap("#decorate-toggle")
    page.get_by_role("button", name="Eşya koy", exact=True).tap()
    catalog=page.locator("#build-catalog")
    expect(catalog).to_be_visible()
    search=page.locator('#catalog-search')
    search.fill('')
    search.press_sequentially('bilgisayar')
    expect(page.locator('#build')).to_be_visible()
    expect(page.locator('#journal')).not_to_be_visible()
    expect(page.locator('#build-cards button')).to_have_count(1)
    page.locator('#build-cards [data-item-id=computer]').tap()
    page.tap('#catalog-favorite')
    expect(page.locator('#catalog-favorite')).to_have_attribute('aria-pressed','true')
    search.fill('')
    page.tap('[data-category=favorites]')
    expect(page.locator('#build-cards button')).to_have_count(1)
    expect(page.locator('#build-cards [data-item-id=computer]')).to_be_visible()
    search.fill('olmayacak-esya')
    expect(page.locator('#catalog-empty')).to_be_visible()
    search.fill('')
    assert page.evaluate("JSON.parse(localStorage.getItem('sude.catalog.favorites.v1')).includes('computer')")
    page.tap('#build-done')
    page.reload()
    page.wait_for_selector('#menu-button')
    page.tap('#decorate-toggle')
    page.get_by_role('button',name='Eşya koy',exact=True).tap()
    page.tap('[data-category=favorites]')
    expect(page.locator('#build-cards [data-item-id=computer]')).to_be_visible()
    page.locator('#build-cards [data-item-id=computer]').tap()
    page.tap('#catalog-favorite')
    expect(page.locator('#catalog-empty')).to_be_visible()
    page.tap('[data-category=music]')

    assert page.locator("#build").bounding_box()["width"] >= 1000
    assert page.locator("#build-categories button").count()==10
    page.locator("#build-categories [data-category=music]").tap()
    expect(page.locator("#build-cards button")).to_have_count(5)
    drums=page.locator("#build-cards [data-item-id=drumkit]")
    drums.tap()
    expect(drums).to_have_attribute("aria-pressed","true")
    expect(catalog).to_be_visible()
    for angle in [90,180,270,0]:
        page.tap("#build-rotate")
        expect(page.locator("#build-rotate")).to_contain_text(str(angle)+"°")
    page.tap("#catalog-toggle")
    expect(catalog).to_be_hidden()
    page.tap("#catalog-toggle")
    expect(catalog).to_be_visible()
    # Category scroll controls and completion remain reachable on a phone.
    page.set_viewport_size(dict(width=390,height=844))
    expect(page.locator("#build-categories")).to_be_visible()
    expect(page.locator("#build-done")).to_be_visible()
    assert page.locator("#build").bounding_box()["width"] <= 390
    page.set_viewport_size(dict(width=844,height=390))
    for control in ['#catalog-search','#catalog-favorite','#build-done']:
        el=page.locator(control)
        el.scroll_into_view_if_needed()
        assert el.evaluate("(el)=>{let r=el.getBoundingClientRect();return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}"), control
    page.set_viewport_size(dict(width=1366,height=768))
    page.tap("#build-done")
    page.set_viewport_size(dict(width=390,height=844))
    page.tap("#menu-button")
    page.tap("#show-patik")
    expect(page.locator("#patik strong")).to_contain_text("Patik")
    expect(page.locator("#patik [aria-pressed=true]")).to_have_text("Serbest dolaş")
    page.locator("#patik").get_by_role("button", name="Odayı süpür").tap()
    page.tap("#patik-target")
    expect(page.locator("#patik-target")).to_be_hidden()
    page.tap("#menu-button")
    page.tap("#show-patik")
    page.fill("#patik input", "Pıtırcık")
    page.tap("#patik form button")
    page.tap("#menu-button")
    expect(page.locator("#show-patik")).to_contain_text("Pıtırcık")
    page.tap("#show-patik")
    page.locator("#patik").get_by_role("button", name="Şakalaş", exact=True).tap()
    expect(page.locator("#cat-note")).to_contain_text("Gülme modülü")
    page.tap("#menu-button")
    page.tap("#show-collection")
    expect(page.locator("#collection")).to_contain_text("Öykü yaz")
    page.tap("#collection header button")
    page.tap('#cash')
    expect(page.locator('#balance')).to_contain_text('1.000')
    expect(page.locator('#balance')).to_contain_text('Sude Lirası (SL)')
    page.select_option('#job', 'garden')
    expect(page.locator('#work')).to_be_enabled()
    page.tap('#sandbox')
    expect(page.locator('#bills')).to_contain_text('donduruldu')
    page.tap('#sandbox')
    page.tap('#account form button')
    for key, rate in [('5','5'), ('0','10')]:
        page.keyboard.press(key)
        expect(page.locator(f'[data-speed="{rate}"]')).to_have_attribute('aria-pressed','true')
    page.tap('#menu-button')
    page.tap('#new-pet')
    page.tap('#pet-save')
    expect(page.locator('#pet-name')).to_have_attribute('aria-invalid','true')
    expect(page.locator('#pet-creator p')).to_contain_text('isim ver')
    page.fill('#pet-name','Lokum')
    expect(page.locator('#pet-name')).not_to_have_attribute('aria-invalid','true')
    page.tap('#pet-cancel')
    page.tap("[data-speed='1']")
    page.tap('#menu-button')
    page.tap('#journal-menu')
    expect(page.locator('#journal')).to_be_visible()
    before=page.locator('#clock').inner_text()
    note="Bugün Tarçın eski koltuğuna döndü.\n<em>Not</em>"
    page.fill('#entry',note)
    page.keyboard.type(' m j 123 d')
    expect(page.locator('#journal output')).to_have_text('Kaydedildi',timeout=15000)
    assert page.locator('#clock').inner_text()==before
    assert not page.locator('#neighborhood').is_visible()
    page.reload()
    page.wait_for_selector("#menu-button")
    expect(page.locator("#show-patik")).to_contain_text("Pıtırcık")
    page.set_viewport_size(dict(width=960,height=600))
    page.tap('#open-journal')
    expect(page.locator('#entry')).to_have_value(note+' m j 123 d')
    page.tap('#journal-close')
    page.tap('#decorate-toggle')
    page.get_by_text('Duvar',exact=True).tap()
    pinch(page)
    expect(page.locator('#build-undo')).to_be_disabled()
    page.tap('#wall-erase')
    expect(page.locator('#wall-erase')).to_have_attribute('aria-pressed','true')
    page.tap('#build-done')
    # Gremlins.js dispatches legacy generic events with keyCode but no key.
    # They must not throw or open an unrelated panel; native input still works.
    page.evaluate("""() => {
      for (const target of [document.body, document, window]){
        const event = new Event('keydown', {bubbles:true,cancelable:true});
        Object.defineProperty(event,'keyCode',{value:74});
        target.dispatchEvent(event);
      }
    }""")
    expect(page.locator('#journal')).not_to_be_visible()
    page.keyboard.press('j')
    expect(page.locator('#journal')).to_be_visible()
    page.tap('#journal-close')
    run_tap(page)
    focus(page)
    page.tap('#menu-button')
    page.tap('#show-story')
    expect(page.locator('#story')).to_be_visible()
    page.select_option('#agency', 'manual')
    page.tap('#wish-order')
    expect(page.locator('#story')).not_to_be_visible()
    page.tap('#menu-button')
    page.tap('#show-story')
    expect(page.locator('#agency')).to_have_value('manual')
    page.tap('#story form button')
    assert not errors,errors
    browser.close()
    print('Journal and touch checks passed')

if __name__=='__main__':
    with sync_playwright() as p:
        check(p)
