'use client';

import { ChevronRight, Home, Shield, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Pageheader() {
  const handleContactClick = () => {
    // Route to contact page
    window.location.href = '/';
  };

  const handleConsultationClick = () => {
    // Route to consultation page
    window.location.href = '/';
  };

  return (
    <section className="bg-background border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 sm:py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link
              href="/"
              className="hover:text-foreground transition-colors flex items-center gap-1"
            >
              <Home className="size-4" />
              <span>Accueil</span>
            </Link>
            <ChevronRight className="size-4" />
            <Link href="/" className="hover:text-foreground transition-colors">
              Informations légales
            </Link>
            <ChevronRight className="size-4" />
            <span className="text-foreground font-medium">Politique de confidentialité</span>
          </nav>

          {/* Title and Description */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
                Politique de Confidentialité
              </h1>
              <p className="text-lg text-muted-foreground">
                Chez Transformez votre bâtiment, nous nous engageons à protéger vos données
                personnelles. Découvrez comment nous collectons, utilisons et protégeons vos
                informations dans le cadre de nos services de rénovation extérieure et d'isolation.
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2" onClick={handleContactClick}>
                <FileText className="size-4" />
                Nous Contacter
              </Button>
              <Button className="gap-2" onClick={handleConsultationClick}>
                <Shield className="size-4" />
                Consultation Gratuite
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap gap-4 mt-6 pt-6 border-t">
            <div className="flex items-center gap-2">
              <div className="size-2 bg-primary rounded-full" />
              <span className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">RGPD</span> Conforme
              </span>
            </div>
            <div className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">15 ans</span> d'expertise RGE
            </div>
            <div className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">2500+</span> bâtiments rénovés
            </div>
            <div className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">98%</span> de satisfaction client
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
