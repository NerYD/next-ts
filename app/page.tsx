export default function Home() {
  return (
    <main className='py-24'>
      <div className='container space-y-6'>
        <h1 className='text-4xl font-semibold tracking-tight'>
          Next.js Template
        </h1>
        <p className='text-base text-neutral-600'>
          You are looking at a clean slate. Replace this section with your app
          shell, pages, or design system primitives.
        </p>
        <div className='space-y-2 text-sm text-neutral-500'>
          <p className='font-medium text-neutral-700'>Quick start checklist:</p>
          <ul className='list-disc space-y-1 pl-5'>
            <li>Update `package.json` metadata.</li>
            <li>Adjust theme tokens or layers in `app/globals.css`.</li>
            <li>Swap this page for your landing experience.</li>
          </ul>
        </div>
      </div>
    </main>
  )
}
