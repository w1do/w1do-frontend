FROM node:lts AS base
WORKDIR /app

# By copying only the package.json and package-lock.json here, we ensure that the following `-deps` steps are independent of the source code.
# Therefore, the `-deps` steps will be skipped if only the source code changes.
COPY package.json package-lock.json ./

FROM base AS prod-deps
RUN npm ci --omit=dev || npm ci --omit=dev

FROM base AS build-deps
RUN npm ci || npm ci

FROM build-deps AS build
ARG SITE_URL
ENV SITE_URL=$SITE_URL
ARG PUBLIC_YM_COUNTER_ID
ENV PUBLIC_YM_COUNTER_ID=$PUBLIC_YM_COUNTER_ID
COPY . .
RUN npm run build

FROM base AS runtime
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY server.mjs ./server.mjs

ENV HOST=0.0.0.0
ENV PORT=4321
EXPOSE 4321
CMD ["node", "./server.mjs"]
