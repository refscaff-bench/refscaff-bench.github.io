project = "RefScaff-Bench"
copyright = "2026, Sina Berk Golech · Center for Bioinformatics, Saarland University"
author = "Sina Berk Golech"
release = "2026.1"

extensions = [
    "myst_nb",
    "sphinx_design",
]

nb_execution_mode = "off"
nb_execution_cache_path = "docs/_build/.jupyter_cache"

myst_enable_extensions = [
    "colon_fence",
    "deflist",
    "dollarmath",
    "amsmath",
]

templates_path = ["_templates"]
exclude_patterns = ["_build", "Thumbs.db", ".DS_Store"]

html_theme = "pydata_sphinx_theme"
html_title = "RefScaff-Bench Documentation"
html_static_path = ["_static"]
html_css_files = ["css/custom.css"]

html_theme_options = {
    "logo": {
        "text": "RefScaff-Bench",
        "image_light": "_static/logo.svg",
        "image_dark": "_static/logo.svg",
    },
    "navbar_align": "content",
    "header_links_before_dropdown": 6,
    "navbar_start": ["navbar-logo"],
    "navbar_center": ["navbar-nav"],
    "navbar_end": ["theme-switcher", "navbar-icon-links"],
    "navbar_persistent": ["search-button"],
    "external_links": [
        {"name": "Portal Home", "url": "/"},
        {"name": "Discussions", "url": "https://github.com/orgs/refscaff-bench/discussions"},
    ],
    "icon_links": [
        {
            "name": "GitHub",
            "url": "https://github.com/refscaff-bench",
            "icon": "fa-brands fa-github",
            "type": "fontawesome",
        }
    ],
    "secondary_sidebar_items": ["page-toc", "sourcelink"],
    "show_prev_next": True,
    "pygments_light_style": "a11y-high-contrast-light",
    "pygments_dark_style": "a11y-high-contrast-dark",
    "footer_start": ["copyright"],
    "footer_end": ["theme-version"],
}
