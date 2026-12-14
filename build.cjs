const { rollup } = require('rollup')
const config = require('./build/rollup.config')
async function emit(options) {
  const { input, output } = config(options)
  const bundle = await rollup(input)
  await bundle.write(output)
  await bundle.close()
}
async function build() {
  await emit({ input: './src/index.js', fileName: './dayjs.min.js' })
  for (const plugin of ['utc', 'timezone', 'weekOfYear', 'customParseFormat', 'localizedFormat', 'isBetween', 'advancedFormat']) {
    await emit({ input: './src/plugin/' + plugin + '/index', fileName: './plugin/' + plugin + '.js', name: 'dayjs_plugin_' + plugin })
  }
}
build().catch(error => { console.error(error); process.exitCode = 1 })
