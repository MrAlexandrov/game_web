interface CountdownSlideProps {
  seconds: number
}

export default function CountdownSlide({ seconds }: CountdownSlideProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <p className="text-3xl text-gray-400 mb-4">Next question in</p>
      <div className="text-[12rem] font-black text-purple-400 leading-none">{seconds}</div>
    </div>
  )
}
