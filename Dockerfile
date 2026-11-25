FROM nginx:alpine
COPY index.html styles.css script.js /usr/share/nginx/html/
COPY one/ /usr/share/nginx/html/one/
RUN printf '{"builtAt":"%s"}\n' "$(date -u '+%Y-%m-%dT%H:%M:%SZ')" > /usr/share/nginx/html/deployment.json
EXPOSE 80
