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
