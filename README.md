# personal-site
My personal website built with Jekyll

## Adding a project

Each project is one Markdown file in `_projects/`. It shows up as a row on
`/projects/` and gets its own page at `/projects/<file-name>/` (the
`project` layout is applied automatically). The list starts sorted by year,
newest first, and visitors can re-sort it by name, category or year.

```yaml
---
title: project name          # lowercase; shown in the list and as the page heading
subtitle: short one-liner     # gray line under the title
category: web app             # lowercase; a sortable column in the list
year: 2026                    # a sortable column; the list opens newest first
description: One to three sentences shown when the row is expanded.
image: /assets/images/my-project.png   # shown in the expanded row and on the project page
image_alt: What the image shows        # alt text for screen readers
---

Full write-up goes here, in Markdown.
```

The list and project page crop images to 4:3, so a landscape image works best.

## Adding a post

Each post is one Markdown file in `_posts/`, named `YYYY-MM-DD-<slug>.md`, where
`<slug>` is the post's title in lowercase with dashes (`The 2 Apps That Changed My
Windows 11 Experience` becomes `the-2-apps-that-changed-my-windows-11-experience`).
The date prefix is required: without it Jekyll skips the file. The post shows up on
`/posts/` and gets its own page at `/posts/<category>/<slug>/` (the `post` layout
is applied automatically).

```yaml
---
title: The Post's Title
category: opinion             # one lowercase word (or-dashed-words); part of the URL
---

Post goes here, in Markdown.
```

Every category also needs its own page listing its posts, at
`posts/<category>/index.html`. Create one the first time you use a new category:

```yaml
---
layout: post_category
title: opinion
category: opinion
---
```

Breadcrumbs follow the URL (nathan dixon / posts / opinion / title). Trails longer
than three steps fold the middle ones into a clickable "…" menu.
