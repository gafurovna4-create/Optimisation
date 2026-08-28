import React, { useMemo } from 'react'

export default function UserProfile({ firstName, lastName }) {
  const fullName = useMemo(() => `${firstName} ${lastName}`.trim(), [firstName, lastName])

  const initials = useMemo(() => {
    const a = firstName ? firstName[0] : ''
    const b = lastName ? lastName[0] : ''
    return (a + b).toUpperCase()
  }, [firstName, lastName])

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">{initials}</div>
        <div>
          <div className="text-sm text-gray-600">User</div>
          <div className="text-lg font-semibold">{fullName}</div>
        </div>
      </div>
    </div>
  )
}
