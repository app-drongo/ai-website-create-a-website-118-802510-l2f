'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Target,
  Users,
  Award,
  Globe,
  ArrowRight,
  Quote,
  Star,
  TrendingUp,
  Heart,
  Lightbulb,
  Home,
  Shield,
  Thermometer,
  Wrench,
} from 'lucide-react';

export default function About() {
  const handleReadStory = () => {
    console.log("Navigation vers l'histoire complète");
  };

  const handleViewTeam = () => {
    console.log("Navigation vers l'équipe complète");
  };

  const values = [
    {
      icon: Shield,
      title: 'Expertise Certifiée',
      description:
        "Nos artisans qualifiés RGE garantissent des travaux conformes aux normes les plus strictes pour votre sécurité et vos économies d'énergie.",
    },
    {
      icon: Thermometer,
      title: 'Performance Énergétique',
      description:
        "Nous optimisons l'isolation de votre bâtiment pour réduire jusqu'à 40% vos factures de chauffage et améliorer votre confort thermique.",
    },
    {
      icon: Heart,
      title: 'Satisfaction Client',
      description:
        'Votre confort est notre priorité. Nous accompagnons chaque projet avec un suivi personnalisé et des garanties étendues.',
    },
    {
      icon: Home,
      title: 'Expert Local',
      description:
        'Présents dans votre région depuis 15 ans, nous connaissons parfaitement les spécificités climatiques et architecturales locales.',
    },
  ];

  const stats = [
    { value: '2008', label: 'Création', icon: Award },
    { value: '2500+', label: 'Bâtiments Rénovés', icon: Home },
    { value: '98%', label: 'Clients Satisfaits', icon: Users },
    { value: '35%', label: 'Économies Moyennes', icon: TrendingUp },
  ];

  const team = [
    {
      name: 'Pierre Dubois',
      role: 'Dirigeant & Expert Isolation',
      image: 'PD',
      bio: "15 ans d'expérience en rénovation énergétique. Certifié RGE et formateur agréé.",
    },
    {
      name: 'Marie Lefebvre',
      role: 'Responsable Technique',
      image: 'ML',
      bio: "Ingénieure thermicienne spécialisée dans l'audit énergétique des bâtiments.",
    },
    {
      name: 'Antoine Martin',
      role: "Chef d'Équipe Façade",
      image: 'AM',
      bio: 'Compagnon du devoir, expert en isolation extérieure et ravalement de façade.',
    },
    {
      name: 'Sophie Bernard',
      role: 'Conseillère Clientèle',
      image: 'SB',
      bio: 'Spécialiste des aides financières et accompagnement dans vos démarches administratives.',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            À Propos de Nous
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Votre Expert Local en
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Rénovation Énergétique
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Depuis 15 ans, nous transformons les bâtiments résidentiels et commerciaux pour
            améliorer leur performance énergétique et le confort de leurs occupants.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Notre Histoire</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Fondée en 2008 par une équipe d'artisans passionnés, notre entreprise est née d'un
                constat simple : trop de propriétaires souffraient de factures énergétiques élevées
                et d'un inconfort thermique dans leurs bâtiments.
              </p>
              <p>
                Spécialisés dans l'isolation extérieure et la rénovation de façades, nous avons
                développé une expertise reconnue qui nous permet de réduire significativement vos
                coûts de chauffage tout en valorisant votre patrimoine.
              </p>
              <p>
                Aujourd'hui, nous sommes fiers d'avoir transformé plus de 2500 bâtiments, permettant
                à nos clients d'économiser en moyenne 35% sur leurs factures énergétiques.
              </p>
            </div>
            <Button onClick={handleReadStory} className="group">
              Découvrir Notre Parcours
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "Chaque bâtiment mérite une isolation performante pour le confort de ses
                      occupants."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">
                      - Pierre Dubois, Dirigeant
                    </cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="text-center border-border/50 hover:border-primary/20 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Nos Engagements</h3>
            <p className="text-muted-foreground">
              Les valeurs qui guident notre travail quotidien et garantissent la qualité de nos
              interventions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="border-border/50 hover:border-primary/20 transition-all duration-300 group"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Notre Équipe d'Experts</h3>
            <p className="text-muted-foreground">
              Des professionnels qualifiés et passionnés, unis pour transformer votre bâtiment et
              améliorer votre confort énergétique.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card
                key={index}
                className="border-border/50 hover:border-primary/20 transition-all duration-300 group"
              >
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button onClick={handleViewTeam} variant="outline" className="group">
              Rencontrer Toute l'Équipe
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "Grâce à l'isolation extérieure réalisée par cette équipe, nous avons divisé nos
                factures de chauffage par deux. Le confort thermique est incomparable !"
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  CM
                </div>
                <div className="text-left">
                  <div className="font-semibold">Catherine Moreau</div>
                  <div className="text-sm text-muted-foreground">
                    Propriétaire, Maison Individuelle
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
