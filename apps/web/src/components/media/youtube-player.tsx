'use client'

import '@videojs/react/video/neutral-skin.css'

import { I18nProvider } from '@videojs/react/i18n'
import { YouTubeVideo } from '@videojs/react/media/youtube-video'
import { NeutralVideoSkin, VideoPlayer } from '@videojs/react/video'
import { useState } from 'react'

// Vídeo do YouTube com os controles do Video.js por cima: a interface do
// YouTube (título, logo, vídeos sugeridos) fica escondida. Com preload='none'
// nada é pedido ao YouTube antes do play, por isso o poster é local.
// O YouTube ainda desenha a faixa de canal e título no começo e na tela final,
// e o logo no canto, sem parâmetro que desligue: o iframe fica 3x mais alto que
// o quadro e centralizado, de modo que o vídeo ocupa o quadro e essas faixas,
// presas às bordas do iframe (canal, título, compartilhar, logo), ficam fora
// da área visível. O skin fixa a altura do iframe com !important numa camada
// que vence as utilities do Tailwind, por isso o estilo vai inline pela ref.
// No fim, o player é montado de novo e volta ao poster, sem a tela de vídeos
// sugeridos.
function cropYouTubeChrome(iframe: HTMLIFrameElement | null) {
	iframe?.style.setProperty('height', '300%', 'important')
	iframe?.style.setProperty('translate', '0 -33.3333%', 'important')
}

export function YouTubePlayer({
	src,
	poster,
	onPlayingChange,
}: {
	src: string
	poster: string
	onPlayingChange?: (playing: boolean) => void
}) {
	const [round, setRound] = useState(0)

	return (
		<I18nProvider locale='pt-BR'>
			<VideoPlayer key={round} poster={poster}>
				<NeutralVideoSkin
					className='size-full overflow-hidden'
					style={
						{
							'--media-accent-color': 'var(--color-lime)',
							'--media-accent-text-color': 'var(--color-ink)',
							'--media-border-color': 'transparent',
							'--media-border-radius': '0',
							'--media-focus-ring-color': 'var(--color-lime)',
							'--media-font-family': 'var(--font-sans)',
						} as React.CSSProperties
					}
				>
					<YouTubeVideo
						ref={cropYouTubeChrome}
						source={{
							src,
							engine: {
								youtube: { rel: 0, iv_load_policy: 3, hl: 'pt-BR' },
							},
						}}
						preload='none'
						onPlay={() => onPlayingChange?.(true)}
						onPause={() => onPlayingChange?.(false)}
						onEnded={() => {
							onPlayingChange?.(false)
							setRound(r => r + 1)
						}}
					/>
				</NeutralVideoSkin>
			</VideoPlayer>
		</I18nProvider>
	)
}
