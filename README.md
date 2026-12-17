# mabl CI demo

A small todo app used to practise a production-style CI/CD pipeline with GitHub Actions and mabl end-to-end tests.

## Run locally

```sh
npm ci
npm start          # http://localhost:3000
npm run lint
```

## Pipeline

| Stage | Workflow | What runs |
|---|---|---|
| Pull request / merge queue | `ci.yml` | `lint`, plus `mabl-ci`: mabl tests labelled `pr-smoke` run headless inside the Actions runner against the app on `localhost` |
| Push to `main` | `deploy.yml` | Deploys `public/` to GitHub Pages, then `mabl-cloud` triggers a mabl deployment event that runs the matching plans in the mabl cloud |

`main` is protected by a ruleset: changes land only through pull requests, `lint` and `mabl-ci` must pass, history stays linear, and force-pushes and deletions are blocked.

## Configuration

| Name | Kind | Used by |
|---|---|---|
| `MABL_CLI_API_KEY` | Actions secret (also a Dependabot secret) | `ci.yml` – mabl "Command Line Interface" API key |
| `MABL_CICD_API_KEY` | Actions secret | `deploy.yml` – mabl "CI/CD integration" API key |
| `MABL_WORKSPACE_ID` | Actions variable | `ci.yml` |
| `MABL_APPLICATION_ID` | Actions variable | `deploy.yml` |
| `MABL_ENVIRONMENT_ID` | Actions variable | both workflows |
