# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-02-27

### Added

- Initial public package structure for `@tcliplab/node-sqlalchemy`.
- Core DSL primitives:
  - `ColType`
  - `Text`
  - `Numeric`
  - `Enum`
  - `Column`
  - `CsvSpec`
- Declaration-order column collection via `CsvSpec.columns()`.
- Ordered header generation via `CsvSpec.headers()`.
- Package metadata and build config:
  - `package.json`
  - `tsconfig.json`
  - `.gitignore`
  - `LICENSE`
- Initial README with motivation, API, and usage examples.

[0.1.0]: https://www.npmjs.com/package/@tcliplab/node-sqlalchemy
