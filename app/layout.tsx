import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ToDoリスト',
  description: 'シンプルなToDoリスト管理アプリ',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body className="bg-slate-50 font-sans">{children}</body>
    </html>
  )
}
