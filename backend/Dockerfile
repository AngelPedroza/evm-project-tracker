# The API image. The first stage compiles the TypeScript; the second keeps only what
# runs: the compiled code and the production dependencies.
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:24-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
# Swagger UI serves the contract, which the code reads three folders above
# dist/api-docs: /docs in the image. Compose passes the docs folder as `contract`.
COPY --from=contract openapi.yaml /docs/openapi.yaml
USER node
EXPOSE 3000
CMD ["node", "dist/main.js"]
