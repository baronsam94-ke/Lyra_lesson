'use client'

import Link from 'next/link'
import { Button } from './ui/button'
import { BookOpen } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="w-full border-b border-gray-200 bg-white/95 backdrop-blur-sm py-4 sticky top-0 z-50">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" prefetch className="flex items-center gap-2 text-xl font-bold text-gray-900">
          <BookOpen className="w-6 h-6 text-blue-600" />
          LyraLesson
        </Link>
        <div className="flex gap-4 items-center">
          <Link
            href="/sign-in"
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  )
}