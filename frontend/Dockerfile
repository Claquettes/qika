FROM node:24-alpine AS dev
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]

FROM dev AS build
# Same origin as the app: nginx forwards /api to the backend.
ENV VITE_API_URL=/api
RUN npm run build

# Serves both sites: the app (APP_HOST) and the promo page (SITE_HOST).
FROM nginxinc/nginx-unprivileged:1.29-alpine AS prod
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY security-headers.conf /etc/nginx/security-headers.conf
COPY --from=build /app/dist /srv/app
COPY promo /srv/promo
COPY public/favicon.svg public/favicon.ico public/apple-touch-icon.png public/icon-512.png /srv/promo/
EXPOSE 8080
