#!/usr/bin/env python3

import os
import re
import sys
import json
import shutil
import hashlib
import subprocess
import tempfile
import yaml
from html import unescape
from io import BytesIO
from pathlib import Path
from PIL import Image
from urllib.request import urlopen, Request
from urllib.error import HTTPError, URLError
from urllib.parse import quote, urlparse


BANNER_WIDTH = 950
MAX_IMAGE_WIDTH = 1600
# Refuse anything bigger than this from a README — it is not a screenshot
MAX_IMAGE_BYTES = 25 * 1024 * 1024
BLOG_CONTENT_DIR = Path("src/content/blog")
PROJECTS_CONTENT_DIR = Path("src/content/projects")

USER_AGENT = "Portfolio-Builder"

GITHUB_TOKEN = os.getenv("GITHUB_TOKEN")
HEADERS = {
    "User-Agent": USER_AGENT,
    "Accept": "application/vnd.github.v3+json"
}
if GITHUB_TOKEN:
    HEADERS["Authorization"] = f"token {GITHUB_TOKEN}"


def fetch_url(url: str) -> str:
    """Fetch content from a URL."""
    try:
        req = Request(url, headers=HEADERS)
        with urlopen(req, timeout=30) as response:
            return response.read().decode('utf-8')
    except (HTTPError, URLError) as e:
        print(f"Warning: Failed to fetch {url}. Error: {e}")
        return ""


def build_frontmatter(metadata: dict) -> str:
    """Serialise frontmatter with a real YAML dumper.

    Interpolating values into `key: "{value}"` breaks the moment a title or a
    GitHub repo description contains a quote, a colon or a newline — and those
    values are not under our control.
    """
    body = yaml.safe_dump(
        {k: v for k, v in metadata.items() if v not in (None, "")},
        allow_unicode=True,
        sort_keys=False,
        default_flow_style=False,
    )
    return f"---\n{body}---\n\n"


def download_image(url: str, images_dir: Path, stem: str, allow_animated: bool = False) -> Path | None:
    """Download a raster image to `images_dir/<stem>.<ext>`.

    Returns None — and the caller keeps the remote URL — when the URL is not
    a raster image (a video, an SVG, an HTML page), is animated and
    `allow_animated` is off (Astro would flatten it to a still), or fails.
    """
    try:
        # Deliberately NOT the shared HEADERS: the URL comes from data.json or
        # a README and can point at any host, while HEADERS carries the GitHub
        # token. Merging the two would hand that token to a stranger.
        req = Request(url, headers={"User-Agent": USER_AGENT})
        with urlopen(req, timeout=30) as response:
            # Decide from the headers before reading the body, so a video
            # behind an image-looking link is never downloaded.
            content_type = response.headers.get_content_type()
            if not content_type.startswith("image/") or content_type == "image/svg+xml":
                print(f" -> Keeping remote {url} ({content_type})")
                return None
            data = response.read(MAX_IMAGE_BYTES + 1)
        if len(data) > MAX_IMAGE_BYTES:
            print(f" -> Keeping remote {url} (larger than {MAX_IMAGE_BYTES} bytes)")
            return None

        # The URL can serve PNG, JPEG or WebP — name the file after what it
        # actually is. `Image.open` only reads the header here.
        with Image.open(BytesIO(data)) as img:
            if getattr(img, "is_animated", False) and not allow_animated:
                print(f" -> Keeping remote {url} (animated)")
                return None
            ext = (img.format or "PNG").lower()
            ext = "jpg" if ext == "jpeg" else ext

        images_dir.mkdir(parents=True, exist_ok=True)
        # Write the bytes we downloaded. Saving through Pillow instead would
        # re-encode them — a lossy round-trip at its default JPEG quality of
        # 75, for a file that is already in its final format.
        image_file = images_dir / f"{stem}.{ext}"
        image_file.write_bytes(data)
        return image_file
    except Exception as e:
        print(f" -> Warning: Failed to download {url}. Error: {e}")
        return None


def fit_image(image_file: Path, label: str, upscale: bool = False) -> None:
    """Resize an image in place. Wider than MAX_IMAGE_WIDTH gets scaled down.

    With `upscale`, one narrower than BANNER_WIDTH is also scaled up so it
    spans the article column. Project banners are hand-picked in data.json
    and normally already wide enough, so callers can leave `upscale` disabled.
    """
    try:
        with Image.open(image_file) as img:
            too_narrow = upscale and img.width < BANNER_WIDTH
            if not too_narrow and img.width <= MAX_IMAGE_WIDTH:
                return

            target = BANNER_WIDTH if too_narrow else MAX_IMAGE_WIDTH
            height = round(img.height * target / img.width)

            # LANCZOS on a palette image resamples the *indices*, which produces
            # garbage colours. Expand to true colour first.
            source = img
            if img.mode == 'P':
                source = img.convert('RGBA' if 'transparency' in img.info else 'RGB')

            resized = source.resize((target, height), Image.Resampling.LANCZOS)
            # `quality` is only read by the lossy encoders; PNG ignores it.
            resized.save(image_file, quality=90, optimize=True)
            print(f" -> Resized {label} to {target}px wide")
    except Exception as e:
        print(f" -> Failed to resize {label}: {e}")


def load_data() -> dict:
    """Read site data from data.json."""
    return json.loads(Path("data.json").read_text(encoding='utf-8'))


def clone_url(repo: str) -> str:
    """Build a GitHub clone URL, using the token only for github.com clones."""
    repo = repo.strip().removesuffix(".git")
    if repo.startswith("https://") or repo.startswith("git@"):
        return repo
    if GITHUB_TOKEN:
        token = quote(GITHUB_TOKEN, safe="")
        return f"https://x-access-token:{token}@github.com/{repo}.git"
    return f"https://github.com/{repo}.git"


def format_error(error: Exception) -> str:
    """Render an error without leaking secrets in command strings."""
    message = str(error)
    if isinstance(error, subprocess.CalledProcessError) and error.stderr:
        message = error.stderr.strip()

    if GITHUB_TOKEN:
        message = message.replace(GITHUB_TOKEN, "***")
        message = message.replace(quote(GITHUB_TOKEN, safe=""), "***")

    return message


def repo_slug(repo: str) -> str:
    """Return a stable folder-safe slug for owner/repo or a GitHub URL."""
    repo = repo.strip().removesuffix(".git").rstrip("/")
    name = repo.split("/")[-1]
    return name.lower()


def prepare_blog_repo(repo_dir: Path) -> None:
    """Clean cloned blog repo files and convert README.md posts to index.md."""
    shutil.rmtree(repo_dir / ".git", ignore_errors=True)
    shutil.rmtree(repo_dir / ".github", ignore_errors=True)
    (repo_dir / "README.md").unlink(missing_ok=True)

    for readme in repo_dir.rglob("README.md"):
        index_file = readme.parent / "index.md"
        if index_file.exists():
            readme.unlink()
        else:
            readme.rename(index_file)


def import_blog_posts(repo_dir: Path, repo: str) -> int:
    """Move post folders from a cloned blog repo into the shared blog root."""
    imported = 0

    for post_dir in repo_dir.iterdir():
        if not post_dir.is_dir() or post_dir.name.startswith("."):
            continue

        if not (post_dir / "index.md").exists():
            print(f" -> Skipping {repo}/{post_dir.name}: no index.md")
            continue

        target = BLOG_CONTENT_DIR / post_dir.name
        if target.exists():
            raise FileExistsError(f"Duplicate blog slug: {post_dir.name}")

        shutil.move(str(post_dir), str(target))
        imported += 1

    return imported


def fetch_project_readme(repo: str) -> str:
    """Fetch a project's README from main, falling back to master."""
    readme = (
        fetch_url(f"https://raw.githubusercontent.com/{repo}/main/README.md")
        or fetch_url(f"https://raw.githubusercontent.com/{repo}/master/README.md")
    )
    if not readme:
        raise RuntimeError("No README found on main or master")
    return readme


def fetch_project_banner(project: dict, project_dir: Path, slug: str) -> str:
    """Download and resize a project's configured banner."""
    banner_url = project.get('banner', '')
    if not banner_url:
        return ''

    print(" -> Downloading banner...")
    banner_file = download_image(banner_url, project_dir / "images", "banner", allow_animated=True)
    if not banner_file:
        return ''

    print(f" -> Banner saved to {banner_file}")
    fit_image(banner_file, f"banner for {slug}")
    return f"./images/{banner_file.name}"


# ── README images ───────────────────────────────────────────────────────────
# Images a README hot-links from GitHub are downloaded next to the entry so
# Astro can optimise them and the page no longer depends on GitHub at view
# time. Anything that cannot be localised safely keeps its remote URL.

FENCE_RE = re.compile(r"^ {0,3}(`{3,}|~{3,})")
MD_IMAGE_RE = re.compile(r'(!\[[^\]]*\]\(\s*)<?(https?://[^\s)>]+)>?((?:\s+"[^"]*")?\s*\))')
# A <p>/<div> at column 0 holding nothing but <img> tags (and <br>s) — the
# usual `<p align="center"><img width="49%"> …</p>` README gallery.
IMG_BLOCK_RE = re.compile(
    r"^<(p|div)\b([^>]*)>\s*((?:<img\b[^>]*>\s*(?:<br\s*/?>\s*)*)+)</\1>[ \t]*$",
    re.IGNORECASE | re.MULTILINE,
)
IMG_TAG_RE = re.compile(r"<img\b([^>]*)>", re.IGNORECASE)
ATTR_RE = re.compile(r'([\w-]+)\s*=\s*(?:"([^"]*)"|\'([^\']*)\'|([^\s"\'>]+))')


def is_github_asset(url: str) -> bool:
    host = urlparse(url).hostname or ""
    return host == "github.com" or host.endswith(".githubusercontent.com")


def parse_attrs(attr_text: str) -> dict:
    return {m[1].lower(): unescape(m[2] or m[3] or m[4] or "") for m in ATTR_RE.finditer(attr_text)}


def css_length(value: str) -> str | None:
    """`49%` → `49%`, `300` → `300px`; anything else is not trusted."""
    value = value.strip()
    if re.fullmatch(r"\d+(\.\d+)?%", value):
        return value
    if re.fullmatch(r"\d+", value):
        return f"{value}px"
    return None


class ImageLocalizer:
    """Downloads README images into one entry's `images/` folder."""

    def __init__(self, images_dir: Path, label: str, known: dict[str, str]):
        self.images_dir = images_dir
        self.label = label
        # url → relative path; seeded with the banner so it is not fetched twice
        self.known = dict(known)

    def local(self, url: str) -> str | None:
        """Relative path of the downloaded copy of `url`, or None."""
        url = unescape(url)
        if not is_github_asset(url):
            return None
        if url not in self.known:
            # A /blob/ link is the HTML viewer page — fetch the raw file instead
            fetch = re.sub(r"^(https://github\.com/[^/]+/[^/]+)/blob/", r"\1/raw/", url)
            stem = hashlib.sha1(url.encode()).hexdigest()[:12]
            image_file = download_image(fetch, self.images_dir, stem)
            if image_file:
                fit_image(image_file, f"{image_file.name} for {self.label}")
                print(f" -> Localised {url}")
            self.known[url] = f"./images/{image_file.name}" if image_file else None
        return self.known[url]

    def markdown_image(self, m: re.Match) -> str:
        path = self.local(m[2])
        return f"{m[1]}{path}{m[3]}" if path else m[0]

    def image_block(self, m: re.Match) -> str:
        """Rewrite an HTML image block as markdown images Astro can optimise.

        The block keeps its own attributes (e.g. `align="center"`) and stays
        an HTML wrapper, so the layout is unchanged; only the images inside
        become markdown. The width they shared moves to a CSS variable (see
        `.readme-images` in src/styles/markdown.css).
        """
        if "class" in parse_attrs(m[2]):
            return m[0]  # would end up with two class attributes
        imgs = [parse_attrs(attrs) for attrs in IMG_TAG_RE.findall(m[3])]
        widths = {img.get("width", "") for img in imgs}
        # Per-image sizes cannot be expressed on a markdown image — leave
        # such blocks alone rather than change how they look.
        if len(widths) != 1 or any("height" in img for img in imgs):
            return m[0]
        width = widths.pop()
        width_css = css_length(width) if width else None
        if width and not width_css:
            return m[0]

        paths = [self.local(img.get("src", "")) for img in imgs]
        if not all(paths):
            return m[0]  # all or nothing, so one block never mixes hosts

        alts = [img.get("alt", "").replace("[", "\\[").replace("]", "\\]") for img in imgs]
        style = f' style="--readme-img-width: {width_css}"' if width_css else ""
        images = "\n".join(f"![{alt}]({path})" for alt, path in zip(alts, paths))
        return f'<div{m[2]} class="readme-images"{style}>\n\n{images}\n\n</div>'

    def localize(self, markdown: str) -> str:
        # Fenced code is copied verbatim — an image example inside it is text
        out, chunk, fence = [], [], None
        for line in markdown.splitlines(keepends=True):
            opener = FENCE_RE.match(line)
            if fence is None and opener:
                out.append(self._localize_text("".join(chunk)))
                chunk, fence = [line], opener[1][0] * len(opener[1])
            elif fence is not None:
                chunk.append(line)
                if line.strip().startswith(fence):
                    out.append("".join(chunk))
                    chunk, fence = [], None
            else:
                chunk.append(line)
        out.append("".join(chunk) if fence is not None else self._localize_text("".join(chunk)))
        return "".join(out)

    def _localize_text(self, text: str) -> str:
        text = IMG_BLOCK_RE.sub(self.image_block, text)
        return MD_IMAGE_RE.sub(self.markdown_image, text)


def write_project(project: dict, projects_dir: Path) -> None:
    """Fetch one project and write it as an Astro content entry."""
    repo = project['url']
    slug = repo_slug(repo)
    project_dir = projects_dir / slug
    if project_dir.exists():
        raise FileExistsError(f"Duplicate project slug: {slug}")

    print(f"Processing {slug}...")

    readme = fetch_project_readme(repo)
    meta = json.loads(fetch_url(f"https://api.github.com/repos/{repo}"))
    banner_path = fetch_project_banner(project, project_dir, slug)

    known = {project['banner']: banner_path} if banner_path else {}
    readme = ImageLocalizer(project_dir / "images", slug, known).localize(readme)

    md_content = build_frontmatter({
        "title": project.get('name', meta.get('name', slug)),
        "description": meta.get('description') or 'No description',
        "url": meta.get('html_url', ''),
        # When the repo was created, and its last code push. `updated_at` is
        # not used: it also moves on metadata-only changes to the repo.
        "published": meta.get('created_at', ''),
        "updated": meta.get('pushed_at', ''),
        # GitHub topics, under the same name and shape as blog post tags
        "tags": meta.get('topics', []),
        "banner": banner_path,
    }) + "\n".join(readme.splitlines()[1:]) + "\n"

    project_dir.mkdir(parents=True, exist_ok=True)
    (project_dir / "index.md").write_text(md_content, encoding='utf-8')


def fetch_blog(data: dict) -> None:
    """Clone all blog repositories listed in data.json into src/content/blog."""
    print("Fetching blog")

    sources = data.get("blog", [])
    if not sources:
        print("No blog sources configured.")
        return

    BLOG_CONTENT_DIR.mkdir(parents=True, exist_ok=True)

    errors = []
    imported_total = 0

    for repo in sources:
        try:
            print(f"Processing blog source {repo}...")
            with tempfile.TemporaryDirectory() as tmp_dir:
                clone_dir = Path(tmp_dir) / repo_slug(repo)

                subprocess.run(
                    ["git", "clone", "--depth", "1", clone_url(repo), str(clone_dir)],
                    check=True,
                    capture_output=True,
                    text=True,
                )

                prepare_blog_repo(clone_dir)
                imported = import_blog_posts(clone_dir, repo)

            imported_total += imported
            print(f" -> Imported {imported} post(s) from {repo}")
        except Exception as e:
            errors.append(f"{repo}: {format_error(e)}")

    if errors:
        print(f"Blog fetched with {len(errors)} error(s):")
        for error in errors:
            print(f" -> {error}")
        sys.exit(1)

    print(f"Blog fetched! Imported {imported_total} post(s).")


def fetch_projects(data: dict) -> None:
    """Fetch project READMEs from GitHub."""
    print("Fetching projects")

    projects_dir = PROJECTS_CONTENT_DIR
    projects_dir.mkdir(parents=True, exist_ok=True)

    projects = data.get('projects', [])
    if not projects:
        return

    errors = []

    for project in projects:
        try:
            write_project(project, projects_dir)
        except Exception as e:
            errors.append(f"{project.get('url', 'unknown')}: {format_error(e)}")

    if errors:
        print(f"Projects fetched with {len(errors)} error(s):")
        for error in errors:
            print(f" -> {error}")
        sys.exit(1)

    print("Projects fetched!")


def main():
    os.chdir(Path(__file__).parent.parent)
    data = load_data()

    fetch_blog(data)
    fetch_projects(data)

    print("Content fetched successfully!")


if __name__ == "__main__":
    main()
