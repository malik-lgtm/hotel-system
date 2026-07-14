import React from "react";
import { Link } from "react-router-dom";

import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa";

const EXPLORE_LINKS = [
  { label: "Destinations", path: "/destination" },
  { label: "Hotels", path: "/hotelss" },
  { label: "Dashboard", path: "/dashboard" },
];

const COMPANY_LINKS = [
  { label: "About Us", path: "/about" },
  { label: "Home", path: "/" },
  { label: "Contact Us", path: "/contact" },
];

export default function Footer() {
  return (
    <footer
      className="m-0 p-0 text-[#EDE6DA]"
      style={{
        backgroundColor: "#211B17",
      }}
    >

      <div
        className="
          w-full
          px-6
          md:px-10
          text-center
        "
        style={{
          paddingTop: "100px",
          paddingBottom: "50px",
        }}
      >


        {/* Footer Content */}

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-4
            gap-12
            pb-10
            border-b
          "
          style={{
            borderColor: "rgba(201,168,115,0.2)",
          }}
        >



          {/* Brand */}

          <div className="flex flex-col items-center">

            <Link to="/">
              <h2
                className="text-3xl font-bold"
                style={{
                  color:"#FBF9F4",
                }}
              >
                A&amp;B
              </h2>
            </Link>


            <p
              className="
                text-sm
                leading-6
                mt-4
                max-w-xs
              "
              style={{
                color:"#B9AFA2",
              }}
            >
              Handcrafted journeys and private travel experiences,
              designed around the way you actually want to see the world.
            </p>



            <div
              className="
                flex
                gap-5
                mt-6
              "
            >

              <a
                href="#"
                className="hover:opacity-70 hover:-translate-y-1 hover:scale-110 transition-all duration-300"
              >
                <FaInstagram size={18}/>
              </a>


              <a
                href="#"
                className="hover:opacity-70 hover:-translate-y-1 hover:scale-110 transition-all duration-300"
              >
                <FaFacebookF size={18}/>
              </a>


              <a
                href="#"
                className="hover:opacity-70 hover:-translate-y-1 hover:scale-110 transition-all duration-300"
              >
                <FaYoutube size={18}/>
              </a>


            </div>


          </div>





          {/* Explore */}

          <div>

            <h4
              className="
                text-[11px]
                uppercase
                mb-5
                tracking-wider
              "
              style={{
                color:"#C9A873",
              }}
            >
              Explore
            </h4>



            <ul
              className="
                space-y-3
                text-sm
              "
              style={{
                color:"#B9AFA2",
              }}
            >

              {
                EXPLORE_LINKS.map(({ label, path })=>(

                  <li key={label}>
                    <Link
                      to={path}
                      className="inline-block hover:text-white hover:translate-x-1 transition-all duration-300"
                    >
                      {label}
                    </Link>
                  </li>

                ))
              }

            </ul>

          </div>






          {/* Company */}

          <div>

            <h4
              className="
                text-[11px]
                uppercase
                mb-5
                tracking-wider
              "
              style={{
                color:"#C9A873",
              }}
            >
              Company
            </h4>


            <ul
              className="
                space-y-3
                text-sm
              "
              style={{
                color:"#B9AFA2",
              }}
            >

              {
                COMPANY_LINKS.map(({ label, path })=>(

                  <li key={label}>

                    <Link
                      to={path}
                      className="inline-block hover:text-white hover:translate-x-1 transition-all duration-300"
                    >
                      {label}
                    </Link>

                  </li>

                ))
              }

            </ul>


          </div>







          {/* Contact */}

          <div>


            <h4
              className="
                text-[11px]
                uppercase
                mb-5
                tracking-wider
              "
              style={{
                color:"#C9A873",
              }}
            >
              Get in Touch
            </h4>



            <ul
              className="
                flex
                flex-col
                items-center
                gap-3
                text-sm
              "
              style={{
                color:"#B9AFA2",
              }}
            >

              <li className="flex items-center gap-2 hover:text-white transition-colors duration-300">
                <Phone size={14}/>
                +1 (212) 555-0148
              </li>


              <li className="flex items-center gap-2 hover:text-white transition-colors duration-300">
                <Mail size={14}/>
                journeys@adamsbutler.com
              </li>


              <li className="flex items-center gap-2 hover:text-white transition-colors duration-300">
                <MapPin size={14}/>
                New York · Dublin
              </li>


            </ul>


          </div>


        </div>







        {/* Bottom Footer */}


        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            gap-4
          "
          style={{
            paddingTop:"30px",
          }}
        >


          <p
            className="text-xs"
            style={{
              color:"#867C6E",
            }}
          >
            © {new Date().getFullYear()} Adams &amp; Butler.
            All rights reserved.
          </p>



          <div
            className="
              flex
              gap-6
              text-xs
            "
            style={{
              color:"#867C6E",
            }}
          >

            <Link
              to="/privacy"
              className="hover:text-white hover:-translate-y-0.5 transition-all duration-300"
            >
              Privacy Policy
            </Link>


            <Link
              to="/terms"
              className="hover:text-white hover:-translate-y-0.5 transition-all duration-300"
            >
              Terms of Service
            </Link>


          </div>


        </div>


      </div>


    </footer>
  );
}