# Docker exercise: HTML form

A basic static HTML form served by Nginx in a Docker container. The form is a visual example only; it has no backend to process submissions.

## Build and run

```sh
docker build -t html-form .
docker run --rm -p 8080:80 html-form
```

Open <http://localhost:8080> in your browser. Press `Ctrl+C` to stop the container.
