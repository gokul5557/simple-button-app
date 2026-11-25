FROM nginx:alpine
COPY index.html styles.css script.js /usr/share/nginx/html/
RUN printf '{"builtAt":"%s"}\n' "$(date -u '+%Y-%m-%dT%H:%M:%SZ')" > /usr/share/nginx/html/deployment.json
EXPOSE 80
