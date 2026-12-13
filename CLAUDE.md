# CLAUDE.md

## Rule: commit messages follow Conventional Commits

Write every commit message in the [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) format: `type: description`, for example `feat: add editable base notes`.

- Use a standard type such as `feat`, `fix`, `refactor`, `style`, `docs`, `test`, `build`, `ci`, `perf` or `chore`.
- Leave out the scope: write `feat: …`, not `feat(ui): …`.
- Mark breaking changes with `!` after the type (`feat!: …`) or a `BREAKING CHANGE:` footer.

## Rule: vet new npm packages and ask before installing

Before installing any new npm package in this repo (`npm install <pkg>`, adding it to `package.json`, or running it with `npx`), research it, report to me, and wait for my permission.

### 1. Check without installing

Do not run the package or its install scripts while checking it. Use current data from the npm registry, the source repository and security advisories, not memory.

- **Identity:** the exact name is the intended package, not a typosquat or lookalike. The linked repository matches it.
- **Vulnerabilities:** known CVEs or GitHub security advisories for the version to be installed.
- **Malware and supply chain:** malware reports or past compromises, `preinstall` / `install` / `postinstall` scripts, unexpected network, filesystem or shell access, obfuscated code, recent changes of maintainer, and missing provenance.
- **Popularity and use:** weekly downloads, dependents, and repository stars and activity.
- **Maintenance:** date of the last release, number of maintainers, deprecation notices and unresolved security issues.
- **Dependencies:** the direct and transitive packages it brings in, checked for the same risks.
- **Anything else that matters:** license, very new versions, required permissions or environment variables.

### 2. Report every package

For each package, give:

- Name and exact version
- What it does and why this repo needs it
- Security findings, including anything you could not verify
- Popularity and maintenance figures
- Recommendation: install, don't install, or use an alternative (including writing it ourselves)

Never describe a package as safe or malware-free if a check was not done. Say what was checked and what was not.

### 3. Ask first

Remind me to check each package on [Socket](https://socket.dev) (`https://socket.dev/npm/package/<name>`) before I answer.

End with a clear request for permission and stop. Do not install until I say yes.

- Permission covers only the packages and versions in the report. A new or different package or version needs a new report and a new yes.
- This applies to every new package, including dev dependencies and ones that seem well known.
