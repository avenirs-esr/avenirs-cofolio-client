# syntax=docker/dockerfile:1
# Image de avenirs-cofolio-backoffice-client, servie par Nginx sous /back-office/.
#
#   docker build -f apps/avenirs-cofolio-backoffice-client/Dockerfile .
#
# Vite fige ces valeurs dans le JavaScript au moment du build. Les valeurs par défaut
# sont celles de srv-dev : l'API est appelée en relatif (/apim/v1/), via le proxy Apache qui
# sert aussi le front. La même image fonctionne donc sur tous les hôtes (poste, dev, qualif, recette).
#
# Le build JS ne dépend pas de l'architecture : il tourne une seule fois sur celle
# du runner ($BUILDPLATFORM), seule l'image Nginx finale existe en amd64 et arm64.
ARG NODE_VERSION=26-alpine
ARG NGINX_VERSION=alpine

FROM --platform=$BUILDPLATFORM node:${NODE_VERSION} AS build
ARG PNPM_VERSION=10.34.2
ARG APP=avenirs-cofolio-backoffice-client
ARG BASE_PATH=/back-office/
ARG API_URL=/apim/v1/
ARG DEMO_MODE=false
ENV IS_DOCKER=true HUSKY=0 CI=true
RUN npm install --global "pnpm@${PNPM_VERSION}"
WORKDIR /app
COPY . .
RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile
RUN printf 'VITE_API_URL=%s\nVITE_ENABLE_MSW=false\nVITE_BASE_PATH=%s\nVITE_DEMO_MODE=%s\n' \
        "$API_URL" "$BASE_PATH" "$DEMO_MODE" > "apps/$APP/.env" \
    && pnpm --filter "$APP" run build-only \
    && mkdir -p /out \
    && cp -r "apps/$APP/dist" "/out/$(echo "$BASE_PATH" | tr -d /)"

FROM nginx:${NGINX_VERSION}
ARG BASE_PATH=/back-office/
COPY --from=build /out/ /usr/share/nginx/html/
RUN printf 'server {\n  listen 80;\n  server_name localhost;\n  location %s {\n    root /usr/share/nginx/html;\n    index index.html;\n    try_files $uri $uri/ %sindex.html;\n  }\n}\n' \
        "$BASE_PATH" "$BASE_PATH" > /etc/nginx/conf.d/default.conf
EXPOSE 80
