import React from 'react'
import logo from '../assets/logo.png'

const Footer = () => {
  return (
    <footer className="bg-white px-5 py-12 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-1">
            <img src={logo} alt="" className="h-6 w-auto" />
            <span className="text-lg font-extrabold text-gray-950">OODI</span>
          </div>
          <p className="mt-6 max-w-52 text-sm leading-6 text-gray-600">
            Savor the artistry where every dish is a culinary masterpiece
          </p>
        </div>

        <div>
          <h2 className="font-bold text-gray-950">Useful links</h2>
          <ul className="mt-5 space-y-3 text-sm text-gray-600">
            <li><button type="button">About us</button></li>
            <li><button type="button">Events</button></li>
            <li><button type="button">Blogs</button></li>
            <li><button type="button">FAQ</button></li>
          </ul>
        </div>

        <div>
          <h2 className="font-bold text-gray-950">Main Menu</h2>
          <ul className="mt-5 space-y-3 text-sm text-gray-600">
            <li><button type="button">Home</button></li>
            <li><button type="button">Offers</button></li>
            <li><button type="button">Menus</button></li>
            <li><button type="button">Reservation</button></li>
          </ul>
        </div>

        <div>
          <h2 className="font-bold text-gray-950">Contact Us</h2>
          <ul className="mt-5 space-y-3 text-sm text-gray-600">
            <li>example@email.com</li>
            <li>+64 958 248 966</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-gray-100 pt-5 text-sm text-gray-600">
        Copyright © 2023 Dscode | All rights reserved
      </div>
    </footer>
  )
}

export default Footer