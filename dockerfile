FROM hub.gob.bo/dockerhub-proxy/library/node:20-alpine AS base
# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
RUN apk add --no-cache libc6-compat
WORKDIR /home/node/app

RUN mkdir -p node_modules && \
    chown -R node:node /home/node/app

COPY --chown=node:node package*.json ./

USER node
RUN npm set registry https://registry.gob.bo/ && \
    npm set strict-ssl false
ENV NEXT_TELEMETRY_DISABLED 1

# ENV NODE_ENV production

RUN npm ci --progress=false --no-audit --ignore-scripts --legacy-peer-deps

FROM base AS build
COPY --chown=node:node . .
ARG RUN_TASK=false
USER root
RUN if [ "$RUN_TASK" = "true" ]; then \
      apk add --no-cache jq ; \
    fi
RUN if [ "$RUN_TASK" = "true" ]; then \
      jq -r '.data.data' secrets.json > secrets_temp.json && \
      jq -r 'to_entries | .[] | "\(.key)=\(.value)"' secrets_temp.json > .env && \
      chown -R node:node .env; \
    fi
USER node

RUN npm run build 
# RUN npm ci --only=prod --omit=optional --omit=dev --progress=false --no-audit --ignore-scripts

FROM hub.gob.bo/dockerhub-proxy/library/node:20-alpine AS release
RUN apk add --no-cache libc6-compat
WORKDIR /home/node/app

RUN mkdir -p node_modules && \
    chown -R node:node /home/node/app

COPY --chown=node:node ./public ./public
COPY --chown=node:node ./package.json ./package.json

COPY --chown=node:node ./next.config.js ./next.config.js
COPY --chown=node:node ./next-env.d.ts ./next-env.d.ts

# COPY --from=build --chown=node:node /home/node/app/.next ./.next
# COPY --from=build --chown=node:node /home/node/app/node_modules ./node_modules

COPY --from=build --chown=node:node /home/node/app/.next/standalone ./
COPY --from=build --chown=node:node /home/node/app/.next/static ./.next/static
RUN npm i sharp@0.33.4

# ENV NEXT_SHARP_PATH /home/node/app/node_modules/sharp

USER node
ARG CI_COMMIT_SHORT_SHA
ARG CI_COMMIT_MESSAGE
ARG CI_COMMIT_REF_NAME
ENV CI_COMMIT_SHORT_SHA=${CI_COMMIT_SHORT_SHA} \
    CI_COMMIT_MESSAGE=${CI_COMMIT_MESSAGE} \
    CI_COMMIT_REF_NAME=${CI_COMMIT_REF_NAME}


FROM release AS production
USER node
CMD  ["sh", "-c",  "node server.js"]
EXPOSE 3000

FROM release AS sandbox
USER node
CMD  ["sh", "-c",  "node server.js"]
EXPOSE 3000

FROM release AS testing-base
USER node
CMD  ["sh", "-c",  "node server.js"]
EXPOSE 3000

FROM release AS development-base
USER node
CMD  ["sh", "-c",  "node server.js"]
EXPOSE 3000
