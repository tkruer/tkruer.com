import { formatNoteDate, getPostData } from '@/lib/get-notes'
import { MDXRemote } from 'next-mdx-remote/rsc'
import rehypePrettyCode from 'rehype-pretty-code'
import GitHubIcon from '@/components/github-icon'
import Image from 'next/image'
import { gruvboxDark, gruvboxLight } from '@/lib/gruvbox-theme'

export async function Note({ note }: { note: string }) {
  const { metadata, content } = await getPostData(note)
  return (
    <article className="flex flex-col gap-4">
        <header className="mt-16 mb-4">
          <h1 className="text-3xl font-bold">{metadata.title}</h1>
          {metadata.publishedAt && (
            <time
              dateTime={metadata.publishedAt}
              className="block mt-2 text-sm text-neutral-600 dark:text-neutral-400"
            >
              {formatNoteDate(metadata.publishedAt)}
            </time>
          )}
        </header>
        <div className="prose dark:prose-invert max-w-none">
            <MDXRemote 
                source={content} 
                options={{
                mdxOptions: {
                    rehypePlugins: [[rehypePrettyCode, { theme: { light: gruvboxLight, dark: gruvboxDark }, keepBackground: true }]],
                },
                }}
                components={components}
            />
        </div>
    </article>
  )
}

const components = {
    // Headings
    h1: (props: React.HTMLProps<HTMLHeadingElement>) => (
      <h1 className="text-3xl font-bold mb-4" {...props} />
    ),
    h2: (props: React.HTMLProps<HTMLHeadingElement>) => (
      <h2 className="text-2xl font-semibold mt-8 mb-4" {...props} />
    ),
    h3: (props: React.HTMLProps<HTMLHeadingElement>) => (
      <h3 className="text-xl font-semibold mt-6 mb-3" {...props} />
    ),
  
    // Paragraph
    p: (props: React.HTMLProps<HTMLParagraphElement>) => (
      <p className="my-4 leading-7" {...props} />
    ),
  
    // Blockquote
    blockquote: (props: React.HTMLProps<HTMLQuoteElement>) => (
      <blockquote
        className="border-l-4 border-gray-300 pl-4 italic my-4"
        {...props}
      />
    ),
  
    // Lists
    ul: (props: React.HTMLProps<HTMLUListElement>) => (
      <ul className="list-disc list-inside ml-6 my-4" {...props} />
    ),
  
    li: (props: React.HTMLProps<HTMLLIElement>) => (
      <li className="mb-1" {...props} />
    ),
  
    // Links
    a: (props: React.HTMLProps<HTMLAnchorElement>) => (
      <a className="text-blue-600 hover:underline" {...props} />
    ),
  
    // Inline code. Code blocks (rehype-pretty-code marks them with
    // data-language) keep the theme's own colors.
    code: (props: React.HTMLProps<HTMLElement> & { 'data-language'?: string }) =>
      props['data-language'] ? (
        <code {...props} />
      ) : (
        <code
          className="rounded px-1 py-0.5 bg-neutral-100 text-[#af3a03] dark:bg-neutral-800 dark:text-[#fe8019]"
          {...props}
        />
      ),
  

    // Bold text (strong)
    strong: (props: React.HTMLProps<HTMLElement>) => (
      <strong className="font-semibold" {...props} />
    ),
  
    // Italic text (em)
    em: (props: React.HTMLProps<HTMLElement>) => (
      <em className="italic" {...props} />
    ),
  
    GitHubIcon: ({ href, className }: { href: string, className?: string }) => (
      <a 
        href={href}
        className="inline-flex items-center gap-2 hover:opacity-80" 
        target="_blank" 
        rel="noopener noreferrer"
      >
        <GitHubIcon className={className} />
      </a>
    ),

    figure: ({ children, caption }: { children: React.ReactNode, caption?: string }) => {
        return (
          <figure className="my-8">
            {children}
            {caption && (
              <figcaption className="text-center text-sm mt-2">
                {caption}
              </figcaption>
            )}
          </figure>
        )
    },

    img: ({ src, alt }: { src: string, alt: string }) => {
      return (
        <div className="my-6 relative">
          <Image
            src={src}
            alt={alt}
            width={800}
            height={400}
            className="rounded-lg transition-opacity duration-300 hover:opacity-95"
            style={{ maxWidth: '100%', height: 'auto' }}
            loading="lazy"
          />
        </div>
      )
    },
  };