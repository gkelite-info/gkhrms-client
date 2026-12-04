interface TabPlaceholderPageProps {
  title: string
}

export default function TabPlaceholderPage({ title }: TabPlaceholderPageProps) {
  return (
    <div className="w-full h-full p-4 md:p-6">
      <div className="w-full h-full min-h-[calc(100vh-140px)] bg-white rounded-2xl border border-gray-100 shadow-2xs flex items-center justify-center p-6">
        <h1 className="text-xl font-bold text-gray-800">{title}</h1>
      </div>
    </div>
  )
}
