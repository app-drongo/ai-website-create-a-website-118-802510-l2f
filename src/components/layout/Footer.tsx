'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Github,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
} from 'lucide-react';

export default function Footer() {
  const router = useRouter();

  // ACTION_PLACEHOLDER_START
  const handleCTA = () => {
    // Choose appropriate route based on context and available pages:
    // "/" available
    // "/mentions-legales" available
    // "/politique-de-confidentialite" available
    router.push('/');
  };
  // ACTION_PLACEHOLDER_END

  const handleNewsletterSignup = () => {
    // Newsletter signup action
    console.log('Newsletter signup clicked');
  };

  const footerSections = [
    {
      title: 'Services de Rénovation',
      links: [
        { name: 'Isolation Thermique', href: '#isolation' },
        { name: 'Rénovation Énergétique', href: '#renovation-energetique' },
        { name: 'Audit Énergétique', href: '/audit' },
        { name: 'Pompes à Chaleur', href: '/pompes-chaleur' },
        { name: 'Panneaux Solaires', href: '/solaire' },
        { name: 'Ventilation VMC', href: '/ventilation' },
      ],
    },
    {
      title: 'Notre Entreprise',
      links: [
        { name: 'À Propos', href: '#about' },
        { name: 'Nos Réalisations', href: '/realisations' },
        { name: "Équipe d'Experts", href: '/equipe' },
        { name: 'Certifications', href: '/certifications' },
        { name: 'Partenaires', href: '/partenaires' },
        { name: 'Contact', href: '#contact' },
      ],
    },
    {
      title: 'Ressources',
      links: [
        { name: "Centre d'Aide", href: '/aide' },
        { name: 'Guides Pratiques', href: '/guides' },
        { name: "Calculateur d'Économies", href: '/calculateur' },
        { name: 'Webinaires', href: '/webinaires' },
        { name: 'Études de Cas', href: '/etudes-cas' },
        { name: 'Subventions', href: '/subventions' },
      ],
    },
    {
      title: 'Légal',
      links: [
        { name: 'Politique de Confidentialité', href: '/politique-de-confidentialite' },
        { name: 'Mentions Légales', href: '/mentions-legales' },
        { name: 'Conditions Générales', href: '/conditions' },
        { name: 'RGPD', href: '/rgpd' },
        { name: 'Assurances', href: '/assurances' },
        { name: 'Garanties', href: '/garanties' },
      ],
    },
  ];

  const socialLinks = [
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com' },
    { name: 'GitHub', icon: Github, href: 'https://github.com' },
  ];

  return (
    <footer className="bg-background border-t border/50">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="size-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">T</span>
                </div>
                <span className="font-bold text-xl">Transformez votre bâtiment</span>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Spécialistes de la rénovation énergétique et de la transformation durable des
                bâtiments. Rejoignez des milliers de propriétaires qui nous font confiance pour
                leurs projets.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">contact@transformez-batiment.fr</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">01 23 45 67 89</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">
                  123 Avenue de la Rénovation, 75001 Paris
                </span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Restez Informé</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Votre adresse email"
                  className="flex-1 px-3 py-2 text-sm border border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
                <Button size="sm" className="px-3" onClick={handleNewsletterSignup}>
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Recevez nos dernières actualités et conseils. Pas de spam, désabonnement facile.
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-semibold text-sm">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border/50 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© 2024 Transformez votre bâtiment. Tous droits réservés.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline flex items-center gap-1">
                Fait avec <Heart className="size-3 text-red-500 fill-current" /> par notre équipe
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground mr-2">Suivez-nous:</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="size-8 rounded-md bg-muted hover:bg-primary/20 flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4 pt-4 border-t border/30">
            <Link
              href="/"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Home
            </Link>
            <Link
              href="/accessibilite"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Accessibilité
            </Link>
            <Link
              href="/cookies"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Paramètres Cookies
            </Link>
            <Link
              href="/support"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
