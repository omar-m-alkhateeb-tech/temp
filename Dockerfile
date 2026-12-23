services:
  web:
    build: .
    container_name: omar-temp-web
    restart: unless-stopped
    ports:
      - "127.0.0.1:8810:3000"