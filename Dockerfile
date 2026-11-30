FROM node:24-alpine AS base
WORKDIR /site
ENV ASTRO_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --no-audit --no-fund

# Development server with live reload (compose.yaml mounts the sources).
FROM base AS dev
COPY . .
EXPOSE 4321
CMD ["npx", "astro", "dev", "--host", "0.0.0.0"]

# Type check and static build.
FROM base AS build
COPY . .
RUN npm run check && npm run build

# Only the generated files, for "make web-build".
FROM scratch AS dist
COPY --from=build /site/dist /
