import { projects } from '@/lib/projects'
import { site } from '@/lib/site'

// Dados estruturados (schema.org) da página inicial: empresa, site e fundador como entidades ligadas.
export const homeJsonLd = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Organization',
			'@id': `${site.url}/#organization`,
			name: site.name,
			legalName: site.legalName,
			url: site.url,
			logo: `${site.url}/icon.svg`,
			image: `${site.url}/opengraph-image.png`,
			description: site.description,
			email: site.email,
			taxID: site.cnpj,
			address: {
				'@type': 'PostalAddress',
				addressLocality: 'São Paulo',
				addressRegion: 'SP',
				addressCountry: 'BR',
			},
			areaServed: { '@type': 'Country', name: 'Brasil' },
			founder: { '@id': `${site.url}/#founder` },
			sameAs: [site.linkedinUrl, site.instagramUrl],
			knowsAbout: [
				'Agentes de IA',
				'Automação de processos com IA',
				'Integração de sistemas (CRM, ERP, WhatsApp, Slack, Notion)',
				'Aplicações sob medida com IA',
				'Prospecção B2B e inteligência de mercado com agentes de IA',
			],
			makesOffer: [
				'Automações',
				'Agentes de IA',
				'Aplicações sob medida',
				'Prospecção B2B e inteligência de mercado',
			].map(name => ({
				'@type': 'Offer',
				itemOffered: { '@type': 'Service', name, areaServed: 'BR' },
			})),
		},
		{
			'@type': 'WebSite',
			'@id': `${site.url}/#website`,
			url: site.url,
			name: site.name,
			inLanguage: 'pt-BR',
			publisher: { '@id': `${site.url}/#organization` },
		},
		{
			'@type': 'Person',
			'@id': `${site.url}/#founder`,
			name: 'Vanderson Arruda',
			jobTitle: 'Fundador e engenheiro de software',
			image: `${site.url}/team/vanderson.webp`,
			worksFor: { '@id': `${site.url}/#organization` },
			sameAs: [site.founderLinkedinUrl, site.portfolioUrl],
		},
		...projects.map(p => ({
			'@type': 'CreativeWork',
			name: p.name,
			headline: p.title,
			description: p.body,
			dateCreated: String(p.year),
			creator: { '@id': `${site.url}/#organization` },
		})),
		...projects.flatMap(p =>
			p.media.flatMap(m =>
				m.kind === 'youtube'
					? [
							{
								'@type': 'VideoObject',
								name: p.name,
								description: p.body,
								thumbnailUrl: `${site.url}${m.poster}`,
								uploadDate: m.uploadDate,
								duration: m.duration,
								embedUrl: `https://www.youtube.com/embed/${new URL(m.src).pathname.slice(1)}`,
								url: m.src,
								inLanguage: 'pt-BR',
								publisher: { '@id': `${site.url}/#organization` },
							},
						]
					: []
			)
		),
	],
}
