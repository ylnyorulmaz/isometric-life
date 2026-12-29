"""Run after a build with Playwright Chromium. Measure the actual Web Audio mix."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright,expect

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--enable-unsafe-swiftshader'])
    page=browser.new_page(has_touch=True,is_mobile=True,viewport=dict(width=820,height=1180))
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.add_init_script("""const connect=AudioNode.prototype.connect;
        AudioNode.prototype.connect=function(node,...args){
          if(node===this.context.destination && this instanceof GainNode){
            const meter=this.context.createAnalyser();
            connect.call(this,meter);
            window.peak=()=>{const a=new Float32Array(meter.fftSize);
              meter.getFloatTimeDomainData(a);return Math.max(...a.map(Math.abs))};
          }
          return connect.call(this,node,...args);
        };""")
    page.goto((Path(__file__).resolve().parents[1]/'index.html').as_uri())
    page.wait_for_selector('#arrival.ready',state='attached')
    def tap(name):
        page.locator('#mobile').get_by_role('button',name=name,exact=True).tap(timeout=7000)
    page.tap('#menu-button')
    page.tap('#show-mobile')
    tap('Müzik seti')
    for style in ['Pop','Rock','Caz']:
        tap(style)
        expect(page.locator('#mobile [aria-pressed=true]')).to_have_text(style)
        page.wait_for_function('window.peak && peak()>.001',timeout=5000)
        print(style,page.evaluate('peak()'))
    tap('Durdur')
    page.wait_for_timeout(400)
    assert page.evaluate('peak()')<.0001
    tap('‹ Telefon')
    tap('Eserlerim')
    page.locator('#collection').get_by_text('Resim yap',exact=True).tap()
    page.keyboard.press('0')
    page.wait_for_function("document.body.innerText.includes('Eserlerim') && !document.querySelector('#collection').open",timeout=60000)
    page.keyboard.press('p')
    tap('Eser pazarı')
    sale=page.locator('#mobile button').filter(has_text='Sat ·')
    expect(sale).to_be_visible()
    sale.tap()
    tap('Satışı onayla')
    expect(page.locator('#mobile')).to_contain_text('karşılığında sattı')
    assert not errors, errors
    print('Sale passed')
    browser.close()
