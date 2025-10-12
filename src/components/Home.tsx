type HomeProps = {
  onClick: () => void;
}
export default function Home({onClick}: HomeProps) {

  return (
    <>
      <div className="flex items-center justify-center min-h-screen px-20">
        <div className="absolute inset-0 bg-[url('https://wallpaperbat.com/img/902969-southwest-missouris-event-planning-guide.jpg')] bg-cover bg-center opacity-60 -z-10 backdrop-blur-lg"></div>
        <div className="flex-1 flex items-center justify-center flex-col gap-5">
          <h1 className="text-5xl font-bold text-blue-700 font-sans">Conference Expense Planner</h1>
          <p className="text-2xl">Plan your next major event with this Nigga!</p>
          <button className="bg-blue-300 font-bold text-2xl px-8 py-3 border border-blue-700 rounded-none shadow hover:bg-blue-400 transition duration-200 text-black">Get Started</button>
        </div>

        <div className="flex-1 flex items-center justify-center flex-col gap-3 text-2xl font-bold text-justify px-20">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Id aspernatur, illo autem provident obcaecati quae omnis architecto harum similique sapiente reiciendis fuga fugiat fugit assumenda. Necessitatibus accusantium consequatur pariatur illo!</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat asperiores dicta, sequi et ut eos neque? Quaerat porro rerum laborum? Architecto nesciunt optio, repellendus reprehenderit vero doloribus quos alias sequi!</p>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Maiores quisquam esse dolores quae quam quos expedita, consequuntur possimus, illum molestiae explicabo laudantium quia dolor fugiat sapiente aliquam soluta quidem accusamus?</p> 
        </div>
      </div>
    </>
  )
}
