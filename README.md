# Day.js timezone replay for MUI X maintainers

[Commitkin](https://www.commitkin.com) runs downstream tests on library pull requests. This independent demonstration supplies the Day.js change for [one MUI X date picker test](https://github.com/commitkin/demo-mui-x-dayjs). Neither upstream project sponsors the demo.

The default branch takes the runtime from [98364bce](https://github.com/iamkun/dayjs/tree/98364bcebc047529345cc8c2bbcc44a6a8c18e79). The proposed change uses [e27ee802](https://github.com/iamkun/dayjs/commit/e27ee8021a512b5770ffe683e010830bb9b6fb6d), the August 15, 2026 merge of [Day.js #3174](https://github.com/iamkun/dayjs/pull/3174), included in [1.11.22](https://github.com/iamkun/dayjs/releases/tag/v1.11.22) on August 16. The manifests retain their original source version, `0.0.0-development`. This replay makes no claim about the original CI.

## Build and verify

Only the core, English locale and seven plugins used here are included. `build.cjs` selects those entries using Day.js's own Rollup and Babel configurations. The compiled UMD files are checked in for offline `npm pack`. Upstream tests, unrelated plugins, declarations and release tooling are omitted.

To reproduce the build, download the matching upstream package-lock.json (SHA-256 `1783e00988501abda97d21864457e420d876053beb2cb2335cdfa96806c636cd` on both revisions) into this directory. With Node 26.14.0 and npm 11.21.3, run

```sh
npm ci --legacy-peer-deps --ignore-scripts --no-audit --no-fund
BABEL_ENV=build node build.cjs
shasum -a 256 dayjs.min.js plugin/timezone.js plugin/utc.js
```

Compare these hashes with the modules loaded by Vitest. The separate control applies only the runtime hunk of [the proposed rounding fix](https://github.com/iamkun/dayjs/pull/3227) to the candidate and rebuilds the same files.

Day.js is distributed under its [MIT license](LICENSE).
