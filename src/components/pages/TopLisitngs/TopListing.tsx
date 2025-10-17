"use client";

import { useState, useEffect } from "react";
import {
  FaMapMarkerAlt,
  FaCamera,
  FaFilm,
  FaHeart,
  FaExpand,
  FaPlus,
} from "react-icons/fa";

interface Listing {
  id: number;
  title: string;
  type: "For Rent" | "For Sale";
  price: string;
  location: string;
  image: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  agent: string;
  agentRole: string;
}

export default function FeaturedListings() {
  const [listings, setListings] = useState<Listing[]>([]);

  useEffect(() => {
    // Simulate fetching data from API
    const sampleListings: Listing[] = [
      {
        id: 1,
        title: "Novo Apartamento com Bela Vista",
        type: "For Rent",
        price: "$34,900 / Mês",
        location: "Belmont Gardens, Chicago",
        image: "/img/product-3/1.jpg",
        bedrooms: 3,
        bathrooms: 2,
        area: 3450,
        agent: "William Seklo",
        agentRole: "Corretor de Imóveis",
      },
      {
        id: 2,
        title: "Apartamentos Modernos",
        type: "For Sale",
        price: "$89,000",
        location: "Belmont Gardens, Chicago",
        image: "/img/product-3/2.jpg",
        bedrooms: 3,
        bathrooms: 2,
        area: 3450,
        agent: "William Seklo",
        agentRole: "Corretor de Imóveis",
      },
      {
        id: 3,
        title: "Apartamento Confortável",
        type: "For Rent",
        price: "$29,900 / Mês",
        location: "Belmont Gardens, Chicago",
        image: "/img/product-3/3.jpg",
        bedrooms: 3,
        bathrooms: 2,
        area: 3450,
        agent: "William Seklo",
        agentRole: "Corretor de Imóveis",
      },
      {
        id: 4,
        title: "Vila de Luxo em Rego Park",
        type: "For Rent",
        price: "$54,000 / Mês",
        location: "Belmont Gardens, Chicago",
        image: "/img/product-3/4.jpg",
        bedrooms: 3,
        bathrooms: 2,
        area: 3450,
        agent: "William Seklo",
        agentRole: "Corretor de Imóveis",
      },
      {
        id: 5,
        title: "Apartamento Bonito em Manhattan",
        type: "For Rent",
        price: "$44,500 / Mês",
        location: "Belmont Gardens, Chicago",
        image: "/img/product-3/5.jpg",
        bedrooms: 3,
        bathrooms: 2,
        area: 3450,
        agent: "William Seklo",
        agentRole: "Corretor de Imóveis",
      },
    ];

    setTimeout(() => setListings(sampleListings), 400);
  }, []);

  return (
    <div className="ltn__product-slider-area ltn__product-gutter pt-115 pb-90 plr--7">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-12 text-center">
            <div className="section-title-area ltn__section-title-2---">
              <h6 className="section-subtitle section-subtitle-2 ltn__secondary-color">
                Propriedades
              </h6>
              <h1 className="section-title">Listagens em Destaque</h1>
            </div>
          </div>
        </div>

        <div className="row ltn__product-slider-item-four-active-full-width slick-arrow-1">
          {listings.length > 0 ? (
            listings.map((item) => (
              <div key={item.id} className="col-lg-12">
                <div className="ltn__product-item ltn__product-item-4">
                  {/* Image */}
                  <div className="product-img">
                    <a href="product-details.html">
                      <img src={item.image} alt={item.title} />
                    </a>

                    {/* Badge */}
                    <div className="product-badge">
                      <ul>
                        <li className="sale-badge bg-green">{item.type}</li>
                      </ul>
                    </div>

                    {/* Location & Gallery */}
                    <div className="product-img-location-gallery">
                      <div className="product-img-location">
                        <ul>
                          <li>
                            <a href="#">
                              <FaMapMarkerAlt /> {item.location}
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="product-img-gallery">
                        <ul>
                          <li>
                            <a href="#">
                              <FaCamera /> 4
                            </a>
                          </li>
                          <li>
                            <a href="#">
                              <FaFilm /> 2
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="product-info">
                    <div className="product-price">
                      <span>{item.price}</span>
                    </div>
                    <h2 className="product-title">
                      <a href="product-details.html">{item.title}</a>
                    </h2>
                    <div className="product-description">
                      <p>
                        Linda e espaçosa casa familiar no coração de Westbury.
                        Recentemente renovada com novo piso de madeira.
                      </p>
                    </div>
                    <ul className="ltn__list-item-2 ltn__list-item-2-before">
                      <li>
                        <span>{item.bedrooms}</span> Quartos
                      </li>
                      <li>
                        <span>{item.bathrooms}</span> Banheiros
                      </li>
                      <li>
                        <span>{item.area}</span> m²
                      </li>
                    </ul>
                  </div>

                  {/* Bottom Section */}
                  <div className="product-info-bottom">
                    <div className="real-estate-agent">
                      <div className="agent-img">
                        <a href="team-details.html">
                          <img src="/img/blog/author.jpg" alt={item.agent} />
                        </a>
                      </div>
                      <div className="agent-brief">
                        <h6>
                          <a href="team-details.html">{item.agent}</a>
                        </h6>
                        <small>{item.agentRole}</small>
                      </div>
                    </div>

                    <div className="product-hover-action">
                      <ul>
                        <li>
                          <a href="#" title="Visualização Rápida">
                            <FaExpand />
                          </a>
                        </li>
                        <li>
                          <a href="#" title="Lista de Desejos">
                            <FaHeart />
                          </a>
                        </li>
                        <li>
                          <a href="product-details.html" title="Detalhes">
                            <FaPlus />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center">
              <p>Carregando listagens...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
