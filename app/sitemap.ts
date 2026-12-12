import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'http://localhost:3105/',
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'daily' as const,
      priority: 1.0,
    },
    {
      url: 'http://localhost:3105/#ecosistema',
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: 'http://localhost:3105/#destacados',
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: 'http://localhost:3105/#productos',
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: 'http://localhost:3105/#soluciones',
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: 'http://localhost:3105/#compania',
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: 'http://localhost:3105/#proceso',
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'weekly' as const,
      priority: 0.6,
    },
    {
      url: 'http://localhost:3105/#roadmap',
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: 'http://localhost:3105/#moderno-id',
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: 'http://localhost:3105/#contacto',
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: 'http://localhost:3105/#portfolio',
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: 'http://localhost:3105/#tecnologias',
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: 'http://localhost:3105/#modelo-de-negocio',
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'monthly' as const,
      priority: 0.5,
    },
  ];
}
