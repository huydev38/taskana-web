# Admin

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 1.0.3.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory. Use the `-prod` flag for a production build.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI README](https://github.com/angular/angular-cli/blob/master/README.md).

## CI and container deployment

The GitHub Actions workflow runs ESLint, Jest unit tests, and a production build on pull requests and pushes to `main`. It builds a Docker image on every run and publishes `huydev38/taskana-web` to Docker Hub for pushes to `main` and version tags (`v*`). Add repository Actions secrets named `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` to enable publishing. The image is served by unprivileged Nginx on port `8080`; `/healthz` is available for Kubernetes health probes and Angular routes fall back to `index.html`.

To enable SonarQube analysis, add a repository Actions secret named `SONAR_TOKEN`. The workflow uses `https://sonar.huydev38.id.vn` and the project key in `sonar-project.properties`; the project must exist on that SonarQube instance and be accessible to the token.

The frontend loads `environments/data-sources/environment-information.json` at runtime to configure its Taskana API, login, and logout URLs. For Kubernetes, provide this file through a ConfigMap mounted at `/usr/share/nginx/html/environments/data-sources/environment-information.json` and set the URLs to values reachable from users' browsers (for example, same-origin paths routed by the Ingress). The image listens on port `8080`.

See the [Taskana User Manual](docs/user-manual.md) for instructions on using Workplace, task
administration, workbaskets, classifications, access management, reports, and settings.
