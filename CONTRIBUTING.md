# 🤝 Contribution Guidelines

<!-- textlint-disable ja-technical-writing/no-exclamation-question-mark -->

Thank you for thinking about contributing to this project!
We hope your ideas will help make this project even better.

<!-- textlint-enable -->

## 📝 How to contribute

### 1. Report an Issue

- Please use [Issues](https://github.com/<Owner/Repository>/issues) to report bugs or suggest features.
- Add enough details (steps, expected behavior, actual behavior).

### 2. Submit a Pull Request

- Fork the repository and create a new branch like `feature/your-feature-name`.
- Make your changes and commit them clearly.
  - Follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).
  - Make one commit per change if possible, and rebase later to clean history.
- Write a clear title and description for your pull request.

## 🔧 Project environment

### Setup

```bash
git clone https://github.com/<Owner/Repository>.git
```

`scripts/libs` is a symlink to `runners/libs`, so both directories use the same libraries.
The checkout needs symlink support.
Without it, the scripts fail with `scripts/libs/args.lib.sh: Not a directory`.

On Windows, enable Developer Mode and clone with:

```bash
git clone -c core.symlinks=true https://github.com/<Owner/Repository>.git
```

To repair an existing checkout:

```bash
git config core.symlinks true
rm scripts/libs
git checkout -- scripts/libs
```

### Testing

When you make changes, please test:

- textlint
  Check writing quality for technical documentation.
- markdownlint
  Check if Markdown format is correct.

### Code style and format

We use these tools:

- Formatter: dprint
- Linters: textlint, markdownlint (with `markdownlint-cli2`)
- Spell checker: cspell

## 📜 Code of Conduct

All contributors must follow our [CODE_OF_CONDUCT.md](https://github.com/aglabo/.github/blob/main/.github/CODE_of_CONDUCT.md).

## 📚 References

- [GitHub Docs: Setting guidelines for repository contributors](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors)

---

## 📬 Create an Issue or PR

<!-- textlint-disable @textlint-ja/ai-writing/no-ai-list-formatting -->

- [🐛 Report a Bug](https://github.com/<Owner/Repository>/issues/new?template=bug_report.yml)
- [✨ Request a Feature](https://github.com/<Owner/Repository>/issues/new?template=feature_request.yml)
- [💬 Open a Topic](https://github.com/<Owner/Repository>/issues/new?template=open_topic.yml)
- [🔀 Create a Pull Request](https://github.com/<Owner/Repository>/compare)

<!-- textlint-enable -->
