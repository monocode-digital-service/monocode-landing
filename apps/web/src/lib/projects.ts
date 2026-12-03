// Portfólio: cada projeto vira um case na seção Projetos. O primeiro abre por padrão.
export type ProjectMedia =
	| { kind: 'flow'; caption?: string }
	| { kind: 'image'; src: string; alt: string; caption?: string }
	| { kind: 'video'; src: string; poster?: string; caption?: string }
	| {
			kind: 'youtube'
			// Link youtu.be: o id do vídeo é o caminho
			src: string
			poster: string
			// Para o VideoObject do JSON-LD: data de publicação e duração ISO 8601
			uploadDate: string
			duration: string
			caption?: string
	  }

export type Project = {
	slug: string
	name: string
	type: 'case' | 'ferramenta'
	year: number
	client: string
	title: string
	facts: readonly { label: string; value: string }[]
	body: string
	media: readonly ProjectMedia[]
}

export const projects: readonly Project[] = [
	{
		slug: 'movvai',
		name: 'Movvai Brands',
		type: 'case',
		year: 2026,
		client: 'Inctech',
		title: 'Uma agência de marketing operada por agentes de IA.',
		facts: [
			{ label: 'Cliente', value: 'Inctech' },
			{ label: 'Produto', value: 'Movvai Brands' },
		],
		body: 'Uma agência inteira, num só lugar. Seis agentes de IA dividem o trabalho como um time de verdade: atendimento, estratégia, pesquisa, redação, revisão e marca. Eles aprendem a voz da marca com o material que ela já tem, planejam o mês de conteúdo numa conversa e produzem cada peça enquanto o time acompanha tudo no quadro. Cada entrega chega revisada, com nota de qualidade e a fonte de cada informação. E nada vai ao ar sem o sim de uma pessoa.',
		media: [
			{
				kind: 'youtube',
				src: 'https://youtu.be/uZQ32NngWaU',
				poster: '/projects/movvai-poster.webp',
				uploadDate: '2026-12-02T17:39:08-08:00',
				duration: 'PT1M13S',
			},
		],
	},
]
