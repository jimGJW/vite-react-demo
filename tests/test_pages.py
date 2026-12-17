#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
=====================================================================
 项目全页面逻辑测试 · Python 自动化 E2E
=====================================================================
自动启动 Vite dev server，用 Playwright 模拟真实用户：
  登录 → 逐页访问 → 检查关键元素渲染 → 代表性交互验证

用法:
  pip install -r tests/requirements.txt
  playwright install chromium
  python tests/test_pages.py

可选环境变量:
  BASE_URL   已运行的 dev server 地址（设置后跳过自动启动）
  KEEP_OPEN   =1 时测试结束不关闭浏览器（便于调试）
=====================================================================
"""
import os
import re
import sys
import time
import signal
import socket
import pathlib
import subprocess

try:
    from playwright.sync_api import sync_playwright, TimeoutError as PWTimeout
except ImportError:
    print("缺少依赖，请先安装：")
    print("  pip install -r tests/requirements.txt")
    print("  playwright install chromium")
    sys.exit(1)

# —— 配置 ——————————————————————————————————————————————
ROOT = pathlib.Path(__file__).resolve().parent.parent
DEFAULT_PORT = 5173
BASE = os.environ.get("BASE_URL", "").rstrip("/") or None
KEEP_OPEN = os.environ.get("KEEP_OPEN") == "1"
TIMEOUT = 8000  # 单步超时 ms

# —— 测试用例配置 ——————————————————————————————————————
# path: 路由 / name: 用例名 / texts: 页面应包含的文本 / selector: 至少存在的元素
CASES = [
    {"path": "/login", "name": "星空登录页", "texts": ["星际控制台", "访问密钥"], "selector": "form"},
    {"path": "/", "name": "首页·两套星空入口", "texts": ["欢迎来到首页"], "selector": ".home-arrays"},
    {"path": "/honghuang", "name": "洪荒阵法总览", "texts": ["阵法总览", "一元"], "selector": ".hh-stage"},
    {"path": "/honghuang", "name": "洪荒三阵·九宫八卦盘", "texts": ["九宫"], "selector": ".jg-grid"},
    {"path": "/stars", "name": "周天星辰（真实星表）", "texts": ["365"], "selector": ".sa-array"},
    {"path": "/about", "name": "关于页", "texts": ["关于"], "selector": "h1"},
    {"path": "/dashboard", "name": "控制台", "texts": ["控制台"], "selector": ".page-card"},
    {"path": "/scan", "name": "扫码", "texts": ["扫码"], "selector": ".page-card"},
    {"path": "/embed", "name": "嵌套预览", "texts": ["嵌套"], "selector": ".embed-page"},
    {"path": "/agent", "name": "AI Agent", "texts": ["Agent"], "selector": ".agent-container"},
    {"path": "/voice", "name": "语音助手", "texts": ["语音"], "selector": ".page-card"},
    {"path": "/form-builder", "name": "配置表单", "texts": ["表单"], "selector": "h1"},
    {"path": "/theme", "name": "主题切换", "texts": ["主题"], "selector": ".theme-toggle"},
    {"path": "/charts", "name": "SVG 图表", "texts": ["图表"], "selector": "svg"},
    {"path": "/command-palette", "name": "命令面板", "texts": ["命令"], "selector": ".page-card"},
    {"path": "/notify", "name": "通知中心", "texts": ["通知"], "selector": ".page-card"},
    {"path": "/data-table", "name": "高级表格", "texts": ["表格"], "selector": "table"},
    # —— 组件对比中心 ——
    {"path": "/antd", "name": "Ant Design 组件库", "texts": ["Ant"], "selector": ".page-card"},
    {"path": "/compare-parent-child", "name": "对比·父子组件传值", "texts": ["父子组件传值"], "selector": ".compare-layout-page"},
    {"path": "/compare-two-way", "name": "对比·双向绑定", "texts": ["双向绑定"], "selector": ".compare-layout-page"},
    {"path": "/compare-provide", "name": "对比·跨层传值", "texts": ["跨层传值"], "selector": ".compare-layout-page"},
    {"path": "/compare-state", "name": "对比·全局状态共享", "texts": ["全局状态"], "selector": ".compare-layout-page"},
    {"path": "/compare-slot", "name": "对比·插槽分发", "texts": ["插槽"], "selector": ".compare-layout-page"},
    {"path": "/compare-ref", "name": "对比·Ref/DOM 操作", "texts": ["Ref"], "selector": ".compare-layout-page"},
    # —— 专题体系（真源计数与探针文案，2026-12 同步）——
    {"path": "/honghuang", "name": "洪荒阵法总览", "texts": ["一元", "九宫"], "selector": ".hh-stage"},
    {"path": "/zhen-war", "name": "洪荒战场（24 阵 / 113 件）", "texts": ["洪荒战场", "113"], "selector": ".zw-space__root"},
    {"path": "/trilogy", "name": "遮天三部曲（10 纪元 / 30 器物）", "texts": ["三部曲", "10 段纪元", "30 件器物"], "selector": ".tl-page"},
    {"path": "/legacy/intro", "name": "存量项目介绍（47 项目）", "texts": ["47", "存量项目"], "selector": "h1"},
    {"path": "/legacy/features", "name": "存量功能反向索引", "texts": ["功能反向索引"], "selector": "h1"},
    {"path": "/astro", "name": "深空数据看板", "texts": ["深空数据看板", "在轨目标"], "selector": ".astro-board"},
    {"path": "/geo", "name": "地球数据看板", "texts": ["地球数据看板"], "selector": ".geo-board"},
    {"path": "/ocean", "name": "海洋数据看板", "texts": ["海洋数据看板"], "selector": ".o-board"},
    {"path": "/timeline", "name": "时空档案", "texts": ["时空档案"], "selector": ".tl-root"},
    {"path": "/market", "name": "市场看板", "texts": ["美股", "大A"], "selector": ".market-board"},
    {"path": "/reader", "name": "小说阅读器", "texts": ["小说阅读", "书架"], "selector": ".reader"},
]


def port_in_use(port):
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        return s.connect_ex(("127.0.0.1", port)) == 0


def wait_for_server(url, timeout=60):
    import urllib.request
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            urllib.request.urlopen(url, timeout=2)
            return True
        except Exception:
            time.sleep(0.5)
    return False


def start_dev_server():
    """启动 Vite dev server，返回 (proc, base_url)"""
    port = DEFAULT_PORT
    while port_in_use(port):
        port += 1
    print(f"[setup] 启动 dev server 于端口 {port} ...")
    proc = subprocess.Popen(
        ["npm", "run", "dev", "--", "--port", str(port), "--strictPort"],
        cwd=str(ROOT),
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        env={**os.environ, "CI": "true"},
    )
    base = f"http://127.0.0.1:{port}"
    if not wait_for_server(base):
        proc.terminate()
        raise RuntimeError("dev server 启动超时")
    print(f"[setup] dev server 就绪: {base}")
    return proc, base


def login(page, base):
    """注入会话获取受保护路由访问权（与 browser-smoke CDP 探针同策略）。

    不用 UI 点击的原因：登录按钮带持续动效，Playwright 的 stable 检查会超时，
    force=True 又会因动画位移点空——两者都造成「页面渲染测试」随机挂在登录页。
    页面渲染测试的关注点是各路由本身，登录走会话注入更可靠；登录 UI 另有交互测试覆盖。
    """
    print("\n[flow] 登录态注入")
    page.goto(f"{base}/login", wait_until="load")
    page.evaluate(
        "() => localStorage.setItem('starfleet.session', JSON.stringify({ name: 'smoke', loginAt: Date.now() }))"
    )
    page.goto(f"{base}/", wait_until="load")
    try:
        page.wait_for_url(f"{base}/", timeout=TIMEOUT)
        print("  ✓ 会话已注入，守卫放行")
        return True
    except PWTimeout:
        print("  ✗ 会话注入后未进入首页")
        return False


def run_case(page, base, case):
    """单个页面测试：访问 + 关键文本 + 选择器"""
    url = f"{base}{case['path']}"
    try:
        page.goto(url, wait_until="load")
        # 等待关键元素出现，确保 React 已渲染
        page.wait_for_selector(case["selector"], timeout=15000)
        # lazy 页面 wait_until=load 只等 HTML 外壳，内容在 effect/chunk 后才落地。
        # 轮询主内容区（与 browser-smoke 同策略）等真实文本出现，再做断言。
        expected = case.get("texts", [])
        deadline = time.time() + 12
        while time.time() < deadline:
            body = page.inner_text("body")
            if not expected or any(t in body for t in expected):
                break
            time.sleep(0.2)
        title = page.title()
        body = page.inner_text("body")

        errors = []
        # 关键文本
        for t in case.get("texts", []):
            if t not in body:
                errors.append(f"缺少文本「{t}」")
        # 关键元素
        sel = case.get("selector")
        if sel and page.locator(sel).count() == 0:
            errors.append(f"缺少元素 {sel}")
    except Exception as e:
        return {
            "path": case["path"],
            "name": case["name"],
            "title": "",
            "pass": False,
            "errors": [f"页面异常: {e}"],
        }

    return {
        "path": case["path"],
        "name": case["name"],
        "title": title,
        "pass": not errors,
        "errors": errors,
    }


def interaction_tests(page, base):
    """代表性交互逻辑验证"""
    results = []

    # 1) 首页计数器
    try:
        page.goto(f"{base}/", wait_until="load")
        btn = page.locator("button", has_text="点击计数").first
        if btn.count():
            before = btn.inner_text()
            btn.click()
            time.sleep(0.3)
            after = btn.inner_text()
            ok = after != before
            results.append({"name": "首页计数器点击自增", "pass": ok,
                             "detail": f"{before} → {after}"})
        else:
            results.append({"name": "首页计数器点击自增", "pass": False,
                             "detail": "未找到计数按钮"})
    except Exception as e:
        results.append({"name": "首页计数器点击自增", "pass": False, "detail": str(e)})

    # 2) 周天星辰（独立页）点击星点弹出详情
    try:
        page.goto(f"{base}/stars", wait_until="load")
        star = page.locator(".sa-star").first
        if star.count():
            star.click(force=True)
            time.sleep(0.4)
            dialog = page.locator(".sa-modal, [role='dialog']").count() > 0
            results.append({"name": "周天星辰点击弹详情", "pass": dialog,
                             "detail": "弹窗已出现" if dialog else "未弹出详情"})
        else:
            results.append({"name": "周天星辰点击弹详情", "pass": False,
                             "detail": "无星点元素"})
    except Exception as e:
        results.append({"name": "周天星辰点击弹详情", "pass": False, "detail": str(e)})

    # 2b) 洪荒三阵·星斗盘：点十二宫祖巫 → 本宫星区亮起 + 详情弹窗
    try:
        page.goto(f"{base}/honghuang", wait_until="load")
        page.wait_for_selector(".hh-node", timeout=10000)
        node = page.locator(".hh-node").first
        if node.count():
            node.click(force=True)
            time.sleep(0.4)
            lit = page.locator(".hh-star.is-lit").count() > 0
            dialog = page.locator(".hh-modal").count() > 0
            results.append({"name": "洪荒三阵点宫亮星区", "pass": lit and dialog,
                             "detail": f"亮星区={lit} 弹窗={dialog}"})
        else:
            results.append({"name": "洪荒三阵点宫亮星区", "pass": False, "detail": "无十二宫节点"})
    except Exception as e:
        results.append({"name": "洪荒三阵点宫亮星区", "pass": False, "detail": str(e)})

    # 2c) 九宫八卦阵：点一格 → 档案弹窗；Esc → 收起
    try:
        page.goto(f"{base}/honghuang", wait_until="load")
        page.wait_for_selector(".jg-cell", timeout=10000)
        page.locator(".jg-cell").first.click(force=True)
        time.sleep(0.4)
        opened = page.locator(".jg-modal").count() > 0
        page.keyboard.press("Escape")
        time.sleep(0.4)
        closed = page.locator(".jg-modal").count() == 0
        results.append({"name": "九宫八卦阵点格弹档案", "pass": opened and closed,
                         "detail": f"弹窗={opened} Esc 收起={closed}"})
    except Exception as e:
        results.append({"name": "九宫八卦阵点格弹档案", "pass": False, "detail": str(e)})

    # 3) 命令面板 Cmd+K 唤起
    try:
        page.goto(f"{base}/command-palette", wait_until="load")
        page.wait_for_selector(".demo-hint-box", timeout=10000)
        time.sleep(0.6)  # 等待 CommandPalette 全局键盘监听注册
        page.keyboard.press("ControlOrMeta+K")
        time.sleep(0.6)
        opened = page.locator("[role='dialog'], .cp-overlay, .cp-input").count() > 0
        results.append({"name": "命令面板 Cmd+K 唤起", "pass": opened,
                         "detail": "面板已打开" if opened else "未唤起"})
        page.keyboard.press("Escape")
    except Exception as e:
        results.append({"name": "命令面板 Cmd+K 唤起", "pass": False, "detail": str(e)})

    # 4) 通知中心 Toast 弹出
    try:
        page.goto(f"{base}/notify", wait_until="load")
        btn = page.locator(".btn--success").first
        if btn.count():
            btn.click()
            time.sleep(0.4)
            toast = page.locator(".notif-toast, [class*='toast']").count() > 0
            results.append({"name": "通知中心 Toast 弹出", "pass": toast,
                             "detail": "Toast 已出现" if toast else "无 Toast"})
        else:
            results.append({"name": "通知中心 Toast 弹出", "pass": False,
                             "detail": "未找到触发按钮"})
    except Exception as e:
        results.append({"name": "通知中心 Toast 弹出", "pass": False, "detail": str(e)})

    # 5) 测试中心前端测试套件全过（点击运行并抓取失败用例名）
    try:
        page.goto(f"{base}/test-center", wait_until="load")
        page.locator(".tc-run-all").click()
        # 等待运行完成：进度条 100%
        page.wait_for_function(
            "() => { const b = document.querySelector('.tc-progress-bar');"
            " return b && b.style.width === '100%'; }",
            timeout=60000,
        )
        time.sleep(0.8)
        fail_names = page.locator(".tc-fail .tc-name").all_inner_texts()
        ok = len(fail_names) == 0
        detail = "全过" if ok else "失败: " + "；".join(fail_names)
        results.append({"name": "前端测试套件全过", "pass": ok, "detail": detail})
    except Exception as e:
        results.append({"name": "前端测试套件全过", "pass": False, "detail": str(e)})

    return results


def print_report(page_results, inter_results):
    print("\n" + "=" * 64)
    print(" 测试报告")
    print("=" * 64)
    total = len(page_results) + len(inter_results)
    passed = sum(1 for r in page_results if r["pass"]) + sum(1 for r in inter_results if r["pass"])

    print(f"\n【页面渲染测试】 {sum(1 for r in page_results if r['pass'])}/{len(page_results)}")
    for r in page_results:
        mark = "✓" if r["pass"] else "✗"
        line = f"  {mark} [{r['path']}] {r['name']}"
        if r["errors"]:
            line += "  " + "；".join(r["errors"])
        print(line)

    print(f"\n【交互逻辑测试】 {sum(1 for r in inter_results if r['pass'])}/{len(inter_results)}")
    for r in inter_results:
        mark = "✓" if r["pass"] else "✗"
        print(f"  {mark} {r['name']}  — {r['detail']}")

    print("\n" + "=" * 64)
    print(f" 总计 {passed}/{total} 通过", end="")
    print("  ✅ 全部通过" if passed == total else "  ❌ 存在失败")
    print("=" * 64)
    return passed == total


def main():
    global BASE
    proc = None
    if not BASE:
        proc, BASE = start_dev_server()

    all_pass = False
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=not KEEP_OPEN)
            ctx = browser.new_context(viewport={"width": 1280, "height": 800})
            page = ctx.new_page()
            page.set_default_timeout(TIMEOUT)

            if not login(page, BASE):
                print("[fatal] 登录失败，无法继续受保护页面测试")
                browser.close()
                return

            page_results = [run_case(page, BASE, c) for c in CASES]
            inter_results = interaction_tests(page, BASE)
            all_pass = print_report(page_results, inter_results)

            # 可选：导出结构化结果，供 PDF 测试报告生成脚本消费（不影响默认行为）
            report_json = os.environ.get("REPORT_JSON", "")
            if report_json:
                import json
                import datetime
                payload = {
                    "generatedAt": datetime.datetime.now().isoformat(timespec="seconds"),
                    "baseUrl": BASE,
                    "pageCases": CASES,
                    "pageResults": page_results,
                    "interactionResults": inter_results,
                    "summary": {
                        "total": len(page_results) + len(inter_results),
                        "passed": sum(1 for r in page_results if r["pass"])
                                  + sum(1 for r in inter_results if r["pass"]),
                    },
                }
                pathlib.Path(report_json).write_text(
                    json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
                print(f"[report] JSON 已导出：{report_json}")

            browser.close()
    finally:
        if proc:
            print("\n[teardown] 关闭 dev server")
            proc.terminate()
            try:
                proc.wait(timeout=10)
            except subprocess.TimeoutExpired:
                proc.kill()

    sys.exit(0 if all_pass else 1)


if __name__ == "__main__":
    main()
