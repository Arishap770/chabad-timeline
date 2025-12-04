export function generateStaticParams() {
  return [
    { id: 'one' },
    { id: 'two' },
  ]
}

export default function TestPage({ params }: { params: { id: string } }) {
  return <div className="p-8 text-white">Test ID: {params.id}</div>
}
