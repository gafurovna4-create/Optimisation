import React from 'react'

export default function ProfilerWrapper({ id = 'app-profiler', children }) {
  const onRender = (id, phase, actualDuration) => {
    // Log simple profiling info to console for local inspection
    // Developer can take screenshots of these logs or use React DevTools Profiler
    // for more detailed traces.
    // eslint-disable-next-line no-console
    console.log(`[Profiler] ${id} (${phase}) took ${actualDuration.toFixed(2)}ms`)
  }

  return <React.Profiler id={id} onRender={onRender}>{children}</React.Profiler>
}
