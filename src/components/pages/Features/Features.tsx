"use client";
import { useEffect, useState } from "react";
import {
  Home,
  Leaf,
  MapPin,
  Wrench,
  Car,
  Tractor,
  Building2,
} from "lucide-react";

interface Feature {
  id: number;
  title: string;
  description: string;
  icon: any;
}

export default function CoreFeatures() {
  const [features, setFeatures] = useState<Feature[]>([]);

  useEffect(() => {
    // Simular dados dinâmicos em tempo real (substitua por chamada de API ou WebSocket)
    const liveFeatures: Feature[] = [
      {
        id: 1,
        title: "Listagens Verificadas",
        description:
          "Cada carro, terreno, casa e máquina é verificado por nossos agentes de confiança para garantir autenticidade e transparência.",
        icon: <Building2 size={32} />,
      },
      {
        id: 2,
        title: "Desenvolvimentos Eco-Inteligentes",
        description:
          "Nossas propriedades listadas promovem eficiência energética e sustentabilidade — ideais para uma vida moderna e ecológica.",
        icon: <Leaf size={32} />,
      },
      {
        id: 3,
        title: "Localizações Privilegiadas",
        description:
          "Encontre ativos estrategicamente localizados perto de vias principais, distritos comerciais e infraestrutura essencial.",
        icon: <MapPin size={32} />,
      },
      {
        id: 4,
        title: "Tecnologia Avançada",
        description:
          "Nossa plataforma utiliza avaliação orientada por IA, tours virtuais e insights de mercado em tempo real para uma experiência de compra perfeita.",
        icon: <Wrench size={32} />,
      },
    ];

    // Simular busca em tempo real
    setTimeout(() => setFeatures(liveFeatures), 500);
  }, []);

  return (
    <div className="ltn__feature-area pt-90 pb-90">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center">
            <div className="section-title-area ltn__section-title-2---">
              <h6 className="section-subtitle section-subtitle-2 ltn__secondary-color">
                Recursos
              </h6>
              <h1 className="section-title">Recursos Principais</h1>
            </div>
          </div>
        </div>

        <div className="row ltn__custom-gutter">
          {features.length > 0 ? (
            features.map((feature) => (
              <div key={feature.id} className="col-lg-3 col-sm-6 col-12">
                <div className="ltn__feature-item ltn__feature-item-6">
                  <div className="ltn__feature-icon">
                    <span>{feature.icon}</span>
                  </div>
                  <div className="ltn__feature-info">
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center">
              <p>Carregando recursos...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
