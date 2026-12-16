import Link from 'next/link'
import { formatNoteDate, getAllPostsData } from '@/lib/get-notes'

export function Notes() {
  const allBlogs = await getAllPostsData()
  return (
    <div>
      {allBlogs
        .sort((a, b) => {
          if (
            a.metadata.publishedAt &&
            b.metadata.publishedAt &&
            new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)
          ) {
            return -1
          }
          return 1
        })
        .map((post) => (
          <Link
            key={post.slug}
            className="group flex flex-col space-y-1 mb-4"
            href={`/notes/${post.slug}`}
          >
            <div className="w-full flex flex-col md:flex-row gap-x-4">
              {post.metadata.publishedAt ? (
                <time
                  dateTime={post.metadata.publishedAt}
                  className="text-neutral-600 dark:text-neutral-400 md:w-[110px] shrink-0 tabular-nums"
                >
                  {formatNoteDate(post.metadata.publishedAt)}
                </time>
              ) : (
                <span className="md:w-[110px] shrink-0" />
              )}
              <p className="text-neutral-900 dark:text-neutral-100 tracking-tight group-hover:underline underline-offset-4">
                {post.metadata.title}
              </p>
            </div>
          </Link>
        ))}
    </div>
  )
}