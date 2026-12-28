export default function register({ checkout, add, hostOnly }) {
  const parallel = checkout('parallel', 'test/run-native.mjs')
  // One lane: the tests import the build, and the native runner builds every
  // fixture into the same output directory.
  add('parallel', 'build', parallel, ['npm', 'run', 'build'])
  add('parallel', 'test', parallel, ['npm', 'test'])
  add('parallel', 'refusals', parallel, ['npm', 'run', 'test:refusals'])
  // Linux and Windows build and run the fixtures on this host; elsewhere the
  // runner ships them to its Linux build machine.
  add('parallel', 'native', parallel, ['node', 'test/run-native.mjs', ...(process.platform !== 'darwin' ? ['--host=local'] : [])])
  if (process.platform === 'win32')
    hostOnly.push('parallel: the ThreadSanitizer builds of test/run-native.mjs (clang has no ThreadSanitizer on Windows)')
}
