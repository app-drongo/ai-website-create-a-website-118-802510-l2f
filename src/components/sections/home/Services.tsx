'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  ArrowRight,
  CheckCircle2,
  Star,
  Home,
  Shield,
  Thermometer,
  Wrench,
  Paintbrush,
  Zap,
  Euro,
  Clock,
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: 'isolation-thermique',
      title: 'Isolation Thermique Complète',
      description: "Réduisez vos factures de chauffage jusqu'à 40%",
      longDescription:
        "Notre service d'isolation thermique utilise les matériaux les plus performants pour garantir une efficacité énergétique optimale. Nous intervenons sur tous types de bâtiments résidentiels et commerciaux.",
      icon: Thermometer,
      benefits: [
        "Isolation par l'extérieur (ITE) certifiée RGE",
        'Matériaux écologiques haute performance',
        'Suppression des ponts thermiques',
        'Amélioration du confort été comme hiver',
      ],
      pricing: 'À partir de 120€/m²',
      timeline: '2-4 semaines selon surface',
      featured: true,
      badge: 'Le Plus Demandé',
    },
    {
      id: 'ravalement-facade',
      title: 'Ravalement de Façade Expert',
      description: 'Protégez et embellissez votre bâtiment durablement',
      longDescription:
        'Nos experts en ravalement redonnent vie à vos façades tout en améliorant leur résistance aux intempéries. Diagnostic gratuit et solutions personnalisées selon votre budget.',
      icon: Paintbrush,
      benefits: [
        'Nettoyage haute pression professionnel',
        'Réparation des fissures et défauts',
        "Application d'enduits protecteurs",
        'Large choix de finitions esthétiques',
      ],
      pricing: 'Devis personnalisé gratuit',
      timeline: '1-3 semaines',
    },
    {
      id: 'renovation-toiture',
      title: 'Rénovation de Toiture',
      description: 'Étanchéité parfaite et isolation renforcée',
      longDescription:
        "Spécialistes de la rénovation de toiture, nous garantissons l'étanchéité et l'isolation de votre couverture. Intervention rapide pour tous types de toitures.",
      icon: Home,
      benefits: [
        "Diagnostic complet de l'état existant",
        'Réfection complète ou partielle',
        'Isolation sous-toiture performante',
        'Garantie décennale sur tous travaux',
      ],
      pricing: 'À partir de 80€/m²',
      timeline: '1-2 semaines',
    },
    {
      id: 'menuiserie-exterieure',
      title: 'Menuiserie Extérieure',
      description: 'Fenêtres et portes haute performance énergétique',
      longDescription:
        'Remplacez vos anciennes menuiseries par des solutions modernes et performantes. Nos menuiseries PVC, aluminium ou bois garantissent isolation et sécurité.',
      icon: Wrench,
      benefits: [
        'Triple vitrage haute performance',
        'Pose certifiée RGE',
        'Sécurité renforcée anti-effraction',
        'Design moderne et personnalisable',
      ],
      pricing: 'À partir de 450€/fenêtre',
      timeline: '1 jour par fenêtre',
      badge: 'Éco-Responsable',
    },
  ];

  const handleGetStarted = (serviceId: string) => {
    console.log(`Demande de devis pour: ${serviceId}`);
    // Redirection vers formulaire de contact avec service pré-sélectionné
  };

  const handleConsultation = () => {
    console.log('Demande de consultation personnalisée');
    // Redirection vers calendrier de rendez-vous
  };

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Services Professionnels
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Nos Solutions de
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Rénovation Extérieure
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Des solutions complètes d'isolation et de rénovation pour transformer votre bâtiment et
            réduire vos coûts énergétiques
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div key={service.id}>
                <div
                  className={`
                  group relative overflow-hidden rounded-2xl
                  ${
                    service.featured
                      ? 'border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-transparent p-8'
                      : 'border border-border/50 p-8 hover:border-primary/20 transition-colors duration-300'
                  }
                `}
                >
                  {/* Service Content */}
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div
                        className={`
                        size-14 rounded-xl flex items-center justify-center
                        ${
                          service.featured
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-primary/10 text-primary'
                        }
                      `}
                      >
                        <Icon className="size-7" />
                      </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-grow space-y-4">
                      {/* Title and Badges */}
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-semibold">{service.title}</h3>
                        {service.badge && (
                          <Badge variant={service.featured ? 'default' : 'secondary'}>
                            {service.badge}
                          </Badge>
                        )}
                        {service.featured && (
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="size-4 fill-yellow-500 text-yellow-500" />
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Descriptions */}
                      <p className="text-lg text-muted-foreground">{service.description}</p>

                      {service.longDescription && (
                        <p className="text-muted-foreground">{service.longDescription}</p>
                      )}

                      {/* Benefits Grid */}
                      <div className="grid sm:grid-cols-2 gap-3 pt-2">
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="size-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{benefit}</span>
                          </div>
                        ))}
                      </div>

                      {/* Pricing and Timeline */}
                      <div className="flex flex-wrap gap-6 pt-4">
                        {service.pricing && (
                          <div className="flex items-center gap-2">
                            <Euro className="size-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">Tarif:</span>
                            <span className="text-sm font-semibold">{service.pricing}</span>
                          </div>
                        )}
                        {service.timeline && (
                          <div className="flex items-center gap-2">
                            <Clock className="size-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">Délai:</span>
                            <span className="text-sm font-semibold">{service.timeline}</span>
                          </div>
                        )}
                      </div>

                      {/* CTA Button */}
                      <div className="pt-4">
                        <Button
                          variant={service.featured ? 'default' : 'outline'}
                          className="group/btn"
                          onClick={() => handleGetStarted(service.id)}
                        >
                          Demander un Devis
                          <ArrowRight className="ml-2 size-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Separator between items */}
                {index < services.length - 1 && <Separator className="my-8" />}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-muted/50 text-center">
          <h3 className="text-2xl font-semibold mb-3">Besoin d'une Solution Sur-Mesure ?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Chaque bâtiment est unique. Nos experts vous proposent des solutions personnalisées
            adaptées à vos besoins et votre budget.
          </p>
          <Button size="lg" onClick={handleConsultation}>
            Consultation Gratuite
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
