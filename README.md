# hugo-theme-memento

This theme was originally created for my own use, but I’ve made an effort to keep it accessible and user-friendly for everyone.

## Required

hugo 0.158.0

## Initialize a new Hugo site

```shell
hugo new site mySite
```

```shell
cd mySite
git init
```

## Installation

```shell
git submodule add -b main https://github.com/toxin98/hugo-theme-memento.git themes/hugo-theme-memento
```

Change `hugo.toml`

```toml
theme = "hugo-theme-memento"
```

## Update

```shell
git submodule update --remote
```

## Sveltia CMS

The theme includes a self-hosted Sveltia CMS build in `static/admin/cms`, so the
CMS application can open without loading its JavaScript assets from a CDN. The
CMS configuration is in `static/admin/config.yml`.

To update the bundled CMS, update the exact `@sveltia/cms` version in
`package.json`, install dependencies, and rebuild:

```shell
npm install
npm run build:cms
```

Commit the generated `static/admin/cms` directory and the dependency lockfile
when publishing a theme update. Do not commit `node_modules`.

This makes the CMS interface and its assets available offline. The configured
GitHub backend still needs a network connection when reading from or publishing
to the remote repository.
