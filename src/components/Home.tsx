type HomeProps = {
  onClick: () => void;
}
export default function Home({ onClick }: HomeProps) {

  return (
    <>
      <div className="relative flex items-center justify-center min-h-screen px-20 bg-[#242424] gap-5">

        <div className="absolute inset-0 bg-[url('https://wallpaperbat.com/img/902969-southwest-missouris-event-planning-guide.jpg')] bg-cover bg-center opacity-30 z-0 pointer-events-none"></div>

        <div className="flex-1 flex items-center justify-center flex-col gap-5 relative z-10">
          <h1 className="text-5xl font-bold text-[#F7EAD7] font-sans text-center">Conference Expense Planner</h1>

          <p className="text-2xl text-white font-semibold">Plan your next major event with us!</p>
          <button
            className="bg-[#e99d7e] font-bold text-2xl px-8 py-3 border rounded-4xl shadow hover:bg-[#DF8B64] transition duration-200 text-[#1C1C1C]"
            onClick={onClick}
          >
            Get Started
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center flex-col gap-3 text font-bold text-sm text-justify p-8 text-[#f4e2be] relative z-10 bg-[#2822298e] rounded-2xl">
          <p>Luminary Events is the all-in-one platform built to transform complex planning into seamless execution. We centralize everything for event managers: attendee registration, speaker logistics, scheduling, and budget tracking. By replacing disjointed tools with a single, intuitive hub, we ensure your team focuses less on administration and more on crafting a brilliant experience.</p>
          <p>The app provides a smooth, personalized experience for attendees with mobile schedules, interactive maps, and real-time networking. For organizers, powerful analytics offer immediate insights for data-driven decisions. Luminary Events turns logistical nightmares into streamlined processes, ensuring every part of your conference is organized and effortless.</p>
          <p>We help you create gatherings that are truly luminary—shining, inspiring, and unforgettable. Take control of your next conference with the confidence that every logistical knot has been tied, allowing you to enjoy the glow of a perfectly executed event.</p>
        </div>
      </div>
    </>
  )
}
