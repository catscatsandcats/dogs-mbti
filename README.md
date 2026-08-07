# dogs-mbti

what kind of dog are you? ✿ a highly unscientific MBTI personality quiz that matches you to a dog breed, tells you your best/worst compatibility matches, and lets you browse all 16 types.

A fork of [cats-mbti](https://github.com/catscatsandcats/cats-mbti), reskinned with dog breeds instead of cats.

## Stack

React 18 + TypeScript + Vite, styled with Tailwind CSS. No backend - fully static, deployed to GitHub Pages.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
