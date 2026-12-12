FROM node:22-alpine
# Vincula la imagen publicada en ghcr.io con este repositorio; sin esto GitHub rechaza la publicación (denied).
LABEL org.opencontainers.image.source="https://github.com/Dankafel/DS2-"
WORKDIR /app
ENV NODE_ENV=production PORT=3000 DB_FILE=/app/data/lospits.db
COPY package.json ./
COPY server ./server
COPY css ./css
COPY js ./js
COPY img ./img
COPY *.html sitemap.xml robots.txt manifest.webmanifest sw.js ./
RUN mkdir -p /app/data && chown -R node:node /app
USER node
VOLUME ["/app/data"]
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "--disable-warning=ExperimentalWarning", "server/index.js"]
