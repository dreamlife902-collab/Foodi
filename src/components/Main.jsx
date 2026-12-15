import React from 'react'
import burgerImage from '../assets/burger.png'
import sandwichImage from '../assets/sandwich.png'
import iceCreamImage from '../assets/musqaymoq.png'
import juiceImage from '../assets/Sok.png'
import fattoushSaladImage from '../assets/Fattoush salad.png'
import vegetableSaladImage from '../assets/Vegetable salad.png'
import eggSaladImage from '../assets/Egg salad.png'
import chefImage from '../assets/povar.png'
import cateringIcon from '../assets/catering.png'
import deliveryIcon from '../assets/Fast delevery.png'
import onlineOrderingIcon from '../assets/online ordiring.png'
import giftCardsIcon from '../assets/gift cards.png'

const categories = [
  { name: 'Main Dish', count: '86 dishes', image: burgerImage },
  { name: 'Break Fast', count: '12 break fast', image: sandwichImage },
  { name: 'Dessert', count: '48 dessert', image: iceCreamImage },
  { name: 'Browse All', count: '255 items', image: juiceImage },
]

const dishes = [
  { name: 'Fattoush salad', description: 'Description of the item', price: '$24.00', rating: '4.9', image: fattoushSaladImage },
  { name: 'Vegetable salad', description: 'Description of the item', price: '$26.00', rating: '4.8', image: vegetableSaladImage },
  { name: 'Egg vegi salad', description: 'Description of the item', price: '$23.00', rating: '4.5', image: eggSaladImage },
]

const services = [
  {
    name: 'Catering',
    description: 'Delight your guests with our flavors and presentation',
    image: cateringIcon,
  },
  {
    name: 'Fast Delivery',
    description: 'We deliver your order promptly to your door',
    image: deliveryIcon,
  },
  {
    name: 'Online Ordering',
    description: 'Explore menu & order with ease using our Online Ordering',
    image: onlineOrderingIcon,
  },
  {
    name: 'Gift Cards',
    description: 'Give the gift of exceptional dining with Foodi Gift Cards',
    image: giftCardsIcon,
  },
]

const Main = () => {
  return (
    <main className="bg-white px-5 py-16 sm:px-8 lg:px-10">
      <section className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-pink-500">
            Customer Favorites
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
            Popular Categories
          </h2>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((category) => (
            <button
              key={category.name}
              type="button"
              className="rounded-2xl border border-gray-100 bg-white px-4 py-5 text-center shadow-[0_12px_30px_rgba(0,0,0,0.07)]"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-12 w-12 object-contain"
                />
              </div>
              <span className="mt-4 block text-sm font-bold text-gray-950 sm:text-base">
                {category.name}
              </span>
              <span className="mt-1 block text-xs text-gray-500 sm:text-sm">
                ({category.count})
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-7xl">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-pink-500">
              Special Dishes
            </p>
            <h2 className="mt-3 max-w-md text-3xl font-extrabold leading-tight text-gray-950 sm:text-4xl">
              Standout Dishes
              <br />
              From Our Menu
            </h2>
          </div>

          <div className="hidden gap-3 sm:flex">
            <button
              type="button"
              aria-label="Previous dishes"
              className="flex h-12 items-center justify-center rounded-full bg-gray-100 px-5 text-sm font-semibold text-gray-500"
            >
              Prev
            </button>
            <button
              type="button"
              aria-label="Next dishes"
              className="flex h-12 items-center justify-center rounded-full bg-green-500 px-5 text-sm font-semibold text-white shadow-lg shadow-green-500/20"
            >
              Next
            </button>
          </div>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {dishes.map((dish) => (
            <article
              key={dish.name}
              className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-5 shadow-[0_12px_35px_rgba(0,0,0,0.08)]"
            >
              <div className="flex h-44 items-center justify-center overflow-hidden rounded-2xl bg-[#f4f7f2]">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="h-full w-full object-contain"
                />
              </div>
              <h3 className="text-base font-bold text-gray-950">
                {dish.name}
              </h3>
              <p className="mt-2 text-sm text-gray-500">{dish.description}</p>

              <div className="mt-4 flex items-center justify-between">
                <p className="text-lg font-bold text-gray-950">
                  <span className="mr-1 text-red-400">$</span>
                  {dish.price.replace('$', '')}
                </p>
                <p className="text-sm font-semibold text-gray-600">{dish.rating}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="flex min-h-80 items-end justify-center px-8 pt-8 sm:min-h-96">
          <img
            src={chefImage}
            alt="Foodi chef"
            className="max-h-96 w-auto max-w-full object-contain"
          />
        </div>

        <div className="py-6">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-red-500">
            Testimonials
          </p>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-gray-950 sm:text-4xl">
            What Our Customers
            <br className="hidden sm:block" /> Say About Us
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-gray-600">
            “I had the pleasure of dining at Foodi last night, and I&apos;m still
            raving about the experience! The attention to detail in presentation
            and service was impeccable”
          </p>

          <div className="mt-8">
            <p className="font-bold text-gray-950">Customer Feedback</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
              <span className="text-lg text-yellow-400">★</span>
              <span className="font-semibold text-gray-900">4.9</span>
              <span>(18.6k Reviews)</span>
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-24 grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-red-500">
            Our Story &amp; Services
          </p>
          <h2 className="mt-4 max-w-lg text-3xl font-extrabold leading-tight text-gray-950 sm:text-4xl">
            Our Culinary Journey
            <br />
            And Services
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-6 text-gray-600 sm:text-base">
            Rooted in passion, we curate unforgettable dining experiences and
            offer exceptional services, blending culinary artistry with warm
            hospitality.
          </p>
          <button
            type="button"
            className="mt-7 rounded-full bg-green-500 px-7 py-3 text-sm font-semibold text-white"
          >
            Explore
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          {services.map((service) => (
            <article
              key={service.name}
              className="flex min-h-40 flex-col items-center justify-center rounded-2xl bg-white px-4 py-5 text-center shadow-[0_8px_24px_rgba(0,0,0,0.10)] sm:min-h-44"
            >
              <img
                src={service.image}
                alt=""
                className="h-9 w-9 object-contain"
              />
              <h3 className="mt-3 text-xs font-bold uppercase text-green-500 sm:text-sm">
                {service.name}
              </h3>
              <p className="mt-2 max-w-40 text-xs leading-4 text-gray-500">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Main