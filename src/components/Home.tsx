type HomeProps = {
  onClick: () => void;
}
export default function Home({onClick}: HomeProps) {

  return (
    <>
      <div className="flex items-center justify-center min-h-screen px-20">
        <div className="absolute inset-0 bg-[url('https://wallpaperbat.com/img/902969-southwest-missouris-event-planning-guide.jpg')] bg-cover bg-center opacity-30 -z-10 backdrop-blur-lg"></div>
        <div className="flex-1 flex items-center justify-center flex-col gap-5">
          <h1 className="text-5xl font-bold text-[#F7EAD7] font-sans">Conference Expense Planner</h1>
          <p className="text-2xl">Plan your next major event with us!</p>
          <button className="bg-[#e99d7e] font-bold text-2xl px-8 py-3 border border-b-white rounded-none shadow hover:bg-[#DF8B64] transition duration-200 text-[#1C1C1C]">Get Started</button>
        </div>

        <div className="flex-1 flex items-center justify-center flex-col gap-3 text-2xl font-bold text-justify px-20 text-[#E5D3AE]">
          <p>Luminary Events is the all-in-one platform built to transform complex planning into seamless execution. We centralize everything for event managers: attendee registration, speaker logistics, scheduling, and budget tracking. By replacing disjointed tools with a single, intuitive hub, we ensure your team focuses less on administration and more on crafting a brilliant experience.</p>
          <p>The app provides a smooth, personalized experience for attendees with mobile schedules, interactive maps, and real-time networking. For organizers, powerful analytics offer immediate insights for data-driven decisions. Luminary Events turns logistical nightmares into streamlined processes, ensuring every part of your conference is organized and effortless.</p>
          <p>We help you create gatherings that are truly luminary—shining, inspiring, and unforgettable. Take control of your next conference with the confidence that every logistical knot has been tied, allowing you to enjoy the glow of a perfectly executed event.</p> 
        </div>
      </div>
    </>
  )
}
