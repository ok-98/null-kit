# Changesets

This directory manages versioning and changelogs for null-kit.

## Workflow

```bash
# 1. After making changes, add a changeset:
pnpm changeset

# 2. When ready to release, bump versions + update changelogs:
pnpm version

# 3. Publish to npm:
pnpm release
```

See [changesets docs](https://github.com/changesets/changesets) for more.
