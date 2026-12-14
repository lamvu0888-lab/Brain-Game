"""Run the five Brain Quest 3D lessons using real Chromium inputs.

Build the game first, then run `python tools/verify-lessons7.py` with
Playwright installed. Set BQ_CHROMIUM_PATH to use a local Chromium executable
in place of the Playwright browser. MOBILE=1 uses emulated touch. PORT, OUT,
WIDTH, HEIGHT and WAIT (milliseconds before screenshots) are optional.

The #qa hook only reads the scene. All taps and drags use projected positions
of the rendered objects. The test never writes to localStorage or app state.
"""
import json
import os
from pathlib import Path
import re
import subprocess
from tempfile import gettempdir
from time import monotonic

from playwright.sync_api import sync_playwright


PROJECT = Path(__file__).resolve().parents[1]
PORT = os.getenv("PORT", "7987")
MOBILE = os.getenv("MOBILE") == "1"
VIEWPORT = {
    "width": int(os.getenv("WIDTH", 390 if MOBILE else 920)),
    "height": int(os.getenv("HEIGHT", 844 if MOBILE else 640)),
}
WAIT = int(os.getenv("WAIT", "2500"))
OUT = Path(os.getenv("OUT", Path(gettempdir()) / ("quest7-qa-mobile" if MOBILE else "quest7-qa")))
START = monotonic()


def log(*args):
    print(round(monotonic() - START, 2), *args, flush=True)


def status():
    return page.evaluate("""() => ({
        mode: window.bqQA?.().mode, location: window.bqQA?.().location,
        sheet: document.querySelector('#sheet[open]')?.innerText,
        lesson: document.querySelector('#lesson')?.innerText,
        targets: window.bqQA?.().targets
    })""")


def snap(name):
    if not name.endswith("complete"):
        page.wait_for_timeout(WAIT)
    page.screenshot(path=str(OUT / (name + ".png")), timeout=60000)
    log("Captured", name)


def click(button):
    if isinstance(button, str):
        button = page.locator(button)
    if MOBILE:
        button.first.tap(timeout=24000)
    else:
        button.first.click(timeout=24000)


def choice(answer):
    click(page.locator("#answers").get_by_role("button", name=str(answer), exact=True))


def position(name):
    page.wait_for_function("k=>!!window.bqQA().targets[k]", arg=name, timeout=20000)
    target = status()["targets"][name]
    return target["x"], target["y"]


def tap(name):
    x, y = position(name)
    if MOBILE:
        page.touchscreen.tap(x, y)
    else:
        page.mouse.click(x, y)


def drag(source, destination):
    x, y = position(source)
    u, v = position(destination)
    if MOBILE:
        cdp = page.context.new_cdp_session(page)

        def gesture(kind, points):
            cdp.send("Input.dispatchTouchEvent", dict(type=kind, touchPoints=points))

        try:
            gesture("touchStart", [dict(x=x, y=y, id=1)])
            gesture("touchMove", [dict(x=(x + u)/2, y=(y + v)/2, id=1)])
            gesture("touchMove", [dict(x=u, y=v, id=1)])
            gesture("touchEnd", [])
        finally:
            cdp.detach()
    else:
        page.mouse.move(x, y)
        page.mouse.down()
        page.mouse.move(u, v, steps=2)
        page.mouse.up()


def enter(place):
    click("#map")
    click(page.get_by_role("button", name={"market":"Pawprint market", "pier":"Penguin pier", "bakery":"Sunrise bakery", "library":"Harbor library", "greenhouse":"Glasshouse lab"}[place],exact=True))
    click("#context")
    page.locator("#lesson").wait_for(state="visible")
    page.wait_for_timeout(680)
    scene = status()
    assert scene["location"] == place and scene["mode"] == "lesson", scene
    snap(place + "-entry")


def completion(place):
    page.locator("#sheet[open]").wait_for(timeout=15000)
    result = status()["sheet"]
    log("Completed", place, result)
    stars = 5 if place in ("market", "pier") else 10
    assert f"You earned {stars} stars!" in result, result
    snap(place + "-complete")
    click(page.get_by_role("button", name="Continue exploring", exact=True))
    page.locator("#map").wait_for(state="visible")
    assert status()["location"] == "town", status()


def bakery():
    enter("bakery")
    drag("chips", "bowl")
    page.wait_for_function("()=>document.querySelector('#title').textContent==='Festival bakery'")
    total, plates = map(int, re.findall(r"\d+", page.locator("#instruction").inner_text())[:2])
    assert total % plates == 0
    log(total, "cookies on", plates, "plates.")
    snap("bakery-tray")
    for i in range(total):
        plate = f"plate:{i % plates}"
        if i == 0:
            drag("cookie", plate)
        else:
            tap("cookie")
            tap(plate)
        if i < total - 1:
            assert f"{total-i-1} left" in page.locator("#instruction").inner_text(), status()
    snap("bakery-share")
    choice(total)
    snap("bakery-division")
    choice(total // plates)
    completion("bakery")


def greenhouse():
    enter("greenhouse")
    drag("seed", "pot:0")
    tap("seed")
    tap("pot:1")
    snap("greenhouse-prediction")
    choice("Blue")
    snap("greenhouse-water")
    drag("water", "pot:0")
    for n in [2, 4, 5, 7]:
        choice("Day " + str(n))
    page.wait_for_timeout(900)
    snap("greenhouse-sprout")
    choice("Compare")
    choice("Blue")
    snap("greenhouse-explain")
    choice("Added water")
    completion("greenhouse")


def library():
    enter("library")
    choice("Next")
    snap("library-scrap")
    tap("scrap")
    assert "3 / 6" in page.locator("#title").inner_text(), status()
    choice("Next")
    snap("library-tree")
    tap("sun")
    assert "5 / 6" in page.locator("#title").inner_text(), status()
    choice("Next")
    snap("library-ending")
    choice("Story time quiz")
    snap("library-questions")
    for answer in ["Finding a lost decoration", "A gust blew it free", "A tiny flash of light",
                   "He ran to the trees", "To keep the sun in place"]:
        choice(answer)
    completion("library")


def run():
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(60000)
    page.goto(f"http://127.0.0.1:{PORT}/Brain-Game/#qa")
    page.wait_for_function("()=>!!window.bqQA")
    page.locator("#map").wait_for(state="visible")
    log("Map loaded", VIEWPORT, "touch" if MOBILE else "mouse")
    assert all(page.evaluate("Object.values(bqQA().access)"))
    enter("market")
    drag("coin:10", "till")
    for value in [5, 1]:
        tap(f"coin:{value}")
        tap("till")
    choice(4)
    completion("market")
    enter("pier")
    drag("fish", "bird:0")
    for i in range(1, 9):
        tap("fish")
        tap(f"bird:{i % 3}")
    choice(3)
    completion("pier")
    bakery()
    greenhouse()
    library()
    saved = page.evaluate("()=>JSON.parse(localStorage.getItem('bq-web-v4'))")
    (OUT / "saved.json").write_text(json.dumps(saved, indent=2, ensure_ascii=False), encoding="utf-8")
    profile = saved["profiles"][0]
    assert profile["stars"] == 40, profile["stars"]
    assert set(profile["sunbeam7"]["stops"]) == {"bakery", "greenhouse", "library"}
    assert not errors, errors
    log("All checks passed. Persisted 40 stars.")


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True, parents=True)
    server = subprocess.Popen(["node", "tools/serve.mjs"], cwd=PROJECT, env={**os.environ, "PORT": PORT})
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(
                executable_path=os.getenv("BQ_CHROMIUM_PATH"),
                args=["--disable-dev-shm-usage", "--use-angle=swiftshader",
                      "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
            )
            try:
                page = browser.new_page(viewport=VIEWPORT, has_touch=MOBILE, is_mobile=MOBILE,
                                        service_workers="block")
                run()
            except Exception:
                log("Failed", status())
                snap("failure")
                raise
            finally:
                browser.close()
    finally:
        server.terminate()
        server.wait()
