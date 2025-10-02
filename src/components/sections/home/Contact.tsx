'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Home, Calculator } from 'lucide-react';

export default function Contact() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyType: '',
    project: '',
    message: '',
  });

  // ACTION_PLACEHOLDER_START
  const handlePrimaryAction = () => {
    router.push('/');
  };
  const handleSecondaryAction = () => {
    router.push('/mentions-legales');
  };
  // ACTION_PLACEHOLDER_END

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Demande de devis soumise:', formData);
    // Traitement du formulaire ici
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactMethods = [
    {
      icon: Phone,
      title: 'Appelez-nous',
      description: 'Conseil gratuit immédiat',
      contact: '01 23 45 67 89',
      action: 'Appeler maintenant',
    },
    {
      icon: Mail,
      title: 'Email',
      description: 'Réponse sous 2h en semaine',
      contact: 'contact@transformezvotrebatiment.fr',
      action: 'Envoyer un email',
    },
    {
      icon: MessageSquare,
      title: 'Devis Express',
      description: 'Estimation en ligne',
      contact: 'Gratuit et sans engagement',
      action: 'Obtenir un devis',
    },
  ];

  const zones = [
    {
      region: 'Île-de-France',
      address: '15 Avenue de la République, 75011 Paris',
      coverage: 'Paris et petite couronne',
    },
    {
      region: 'Rhône-Alpes',
      address: '42 Rue de la Liberté, 69003 Lyon',
      coverage: 'Lyon et agglomération',
    },
    {
      region: 'PACA',
      address: '28 Boulevard Michelet, 13008 Marseille',
      coverage: 'Marseille et Bouches-du-Rhône',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Votre Projet
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Démarrons Votre
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Rénovation Énergétique
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Obtenez votre devis gratuit personnalisé et découvrez combien vous pouvez économiser sur
            vos factures de chauffage.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Contact Form */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Calculator className="size-6 text-primary" />
                Demande de Devis Gratuit
              </CardTitle>
              <CardDescription>
                Remplissez ce formulaire pour recevoir votre estimation personnalisée sous 24h.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Nom et Prénom *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="Jean Dupont"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="06 12 34 56 78"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    placeholder="jean.dupont@email.fr"
                  />
                </div>

                <div>
                  <label htmlFor="propertyType" className="block text-sm font-medium mb-2">
                    Type de Bâtiment *
                  </label>
                  <select
                    id="propertyType"
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  >
                    <option value="">Sélectionnez votre type de bâtiment</option>
                    <option value="maison-individuelle">Maison individuelle</option>
                    <option value="appartement">Appartement</option>
                    <option value="immeuble-copropriete">Immeuble en copropriété</option>
                    <option value="batiment-commercial">Bâtiment commercial</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="project" className="block text-sm font-medium mb-2">
                    Votre Projet *
                  </label>
                  <select
                    id="project"
                    name="project"
                    value={formData.project}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  >
                    <option value="">Choisissez votre projet</option>
                    <option value="isolation-exterieure">Isolation thermique extérieure</option>
                    <option value="ravalement-facade">Ravalement de façade</option>
                    <option value="isolation-toiture">Isolation de toiture</option>
                    <option value="renovation-complete">Rénovation énergétique complète</option>
                    <option value="audit-energetique">Audit énergétique</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Détails de votre projet
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                    placeholder="Décrivez votre projet : surface approximative, problèmes rencontrés, objectifs d'économies..."
                  />
                </div>

                <Button type="submit" className="w-full text-base py-6 group">
                  Obtenir Mon Devis Gratuit
                  <Send className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  En soumettant ce formulaire, vous acceptez d'être contacté par nos experts.
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Quick Contact Methods */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Phone className="size-5 text-primary" />
                Contactez Nos Experts
              </h3>
              <div className="grid gap-4">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <Card
                      key={index}
                      className="border-border/50 hover:border-primary/20 transition-colors cursor-pointer group"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <Icon className="size-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{method.title}</h4>
                            <p className="text-sm text-muted-foreground mb-2">
                              {method.description}
                            </p>
                            <p className="font-medium text-primary">{method.contact}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Service Areas */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <MapPin className="size-5 text-primary" />
                Nos Zones d'Intervention
              </h3>
              <div className="space-y-3">
                {zones.map((zone, index) => (
                  <div key={index} className="p-4 border border-border/50 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold">{zone.region}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{zone.address}</p>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {zone.coverage}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Business Hours */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Clock className="size-5 text-primary" />
                  Horaires d'Ouverture
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Lundi - Vendredi</span>
                    <span>8h00 - 18h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Samedi</span>
                    <span>9h00 - 16h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Dimanche</span>
                    <span className="text-muted-foreground">Fermé</span>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-primary/10 rounded-lg">
                  <p className="text-sm text-primary font-medium flex items-center gap-2">
                    <Home className="size-4" />
                    Urgences isolation disponibles 7j/7
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* CTA Buttons */}
            <div className="space-y-3">
              <Button onClick={handlePrimaryAction} className="w-full">
                Retour à l'Accueil
              </Button>
              <Button onClick={handleSecondaryAction} variant="outline" className="w-full">
                Mentions Légales
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
