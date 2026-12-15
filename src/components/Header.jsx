import logo from '../assets/logo.png'
import foodImage from '../assets/nav.png'
const Header = () => {
  return (
    <div className="min-h-screen bg-white text-gray-950">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <button type="button" className="flex items-center" aria-label="Foodi home">
          <img src={logo} alt="Foodi" className="h-auto w-24" />
        </button>

        <ul className="hidden items-center gap-10 text-sm font-medium md:flex">
          <li><button type="button" className="text-green-500">Home</button></li>
          <li><button type="button">Menu</button></li>
          <li><button type="button">Services</button></li>
          <li><button type="button">Offers</button></li>
        </ul>

        <button
          type="button"
          className="rounded-full bg-green-500 px-6 py-3 text-sm font-semibold text-white"
        >
          Contact
        </button>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-8 px-6 pb-16 pt-8 md:grid-cols-2 md:gap-4 md:px-10 md:pb-24 md:pt-12">
        <div className="max-w-xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-green-500">
            Fresh and delicious
          </p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Dive into Delights Of Delectable{' '}
            <span className="text-green-500">Food</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-gray-600 sm:text-lg">
            Where Each Plate Weaves a Story of Culinary Mastery and Passionate
            Craftsmanship
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button
              type="button"
              className="rounded-full bg-green-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-green-500/20"
            >
              Order Now
            </button>
            <button
              type="button"
              className="px-2 py-3 text-sm font-semibold text-gray-700"
            >
              Watch Video
            </button>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <img
            src={foodImage}
            alt="A woman enjoying a bowl and plate of pasta"
            className="w-full max-w-md object-contain sm:max-w-lg"
          />
        </div>      
      </section>
    </div>
  )
}

export default Header
