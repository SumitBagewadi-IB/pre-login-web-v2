"""Imports every pages_*.py module so each one registers its pages (shell.reg) before anything renders or links."""
import os, importlib
HERE = os.path.dirname(os.path.abspath(__file__))
import shell, pages_a, pages_b, pages_c
MODULES = ['pages_blog', 'pages_calc', 'pages_corp', 'pages_inv', 'pages_prod', 'pages_tools', 'pages_screeners', 'pages_ipod', 'pages_prod2', 'pages_prod3', 'pages_misc', 'pages_calcv', 'pages_records']
HOOKS = []   # modules append f(out_assets_dir) here to write data files after the pages are built (see build.py)
for m in MODULES:
    if os.path.exists(os.path.join(HERE, m + '.py')):
        mod = importlib.import_module(m)
        if hasattr(mod, 'build_assets'): HOOKS.append(mod.build_assets)
# Reliance Industries has the full five-tab page: source/build.py builds it and source/export_site.py writes it into web-pages as
# stock-reliance-industries-ltd(.html, -technicals.html, -fno.html, -news.html, -events.html). The generic template must not overwrite it.
shell.REG.pop('/stock/reliance-industries-ltd', None)
shell.LOCAL['/stock/reliance-industries-ltd'] = 'stock-reliance-industries-ltd.html'
for _t, _f in [('technicals', 'technicals'), ('fno', 'fno'), ('news', 'news'), ('events', 'events')]:
    shell.LOCAL['/stock/reliance-industries-ltd/' + _t] = f'stock-reliance-industries-ltd-{_f}.html'
