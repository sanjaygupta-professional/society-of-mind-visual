// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import astroMermaid from 'astro-mermaid';

// https://astro.build/config
export default defineConfig({
	integrations: [
		// Mermaid must come before Starlight
		astroMermaid({
			theme: 'default',
			autoTheme: true,
		}),
		starlight({
			title: 'Society of Mind Visual',
			description: 'A visual learning companion for Marvin Minsky\'s "Society of Mind"',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/sanjaygupta-professional/society-of-mind-visual' }
			],
			sidebar: [
				{
					label: 'Start Here',
					items: [
						{ label: 'Welcome', slug: 'index' },
					],
				},
				{
					label: 'Part I: Foundations',
					collapsed: true,
					items: [
						{
							label: '1. Prologue',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/01-prologue/overview' },
								{ label: '1.1 Agents of Mind', slug: 'chapters/01-prologue/1-1-agents' },
								{ label: '1.2 Mind and Brain', slug: 'chapters/01-prologue/1-2-brain' },
								{ label: '1.3 Society of Mind', slug: 'chapters/01-prologue/1-3-society' },
							],
						},
						{
							label: '2. Wholes and Parts',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/02-wholes-parts/overview' },
								{ label: '2.1 Components', slug: 'chapters/02-wholes-parts/2-1-components-connections' },
								{ label: '2.2 Novelists', slug: 'chapters/02-wholes-parts/2-2-novelists-reductionists' },
								{ label: '2.3 Parts and Wholes', slug: 'chapters/02-wholes-parts/2-3-parts-wholes' },
								{ label: '2.4 Holes and Parts', slug: 'chapters/02-wholes-parts/2-4-holes-parts' },
								{ label: '2.5 Easy Things Hard', slug: 'chapters/02-wholes-parts/2-5-easy-things-hard' },
								{ label: '2.6 Are People Machines?', slug: 'chapters/02-wholes-parts/2-6-are-people-machines' },
							],
						},
						{
							label: '3. Conflict and Compromise',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/03-conflict-compromise/overview' },
								{ label: '3.1 Conflict', slug: 'chapters/03-conflict-compromise/3-1-conflict' },
								{ label: '3.2 Noncompromise', slug: 'chapters/03-conflict-compromise/3-2-noncompromise' },
								{ label: '3.3 Hierarchies', slug: 'chapters/03-conflict-compromise/3-3-hierarchies' },
								{ label: '3.4 Heterarchies', slug: 'chapters/03-conflict-compromise/3-4-heterarchies' },
								{ label: '3.5 Destructiveness', slug: 'chapters/03-conflict-compromise/3-5-destructiveness' },
								{ label: '3.6 Pain and Pleasure', slug: 'chapters/03-conflict-compromise/3-6-pain-pleasure' },
							],
						},
						{
							label: '4. The Self',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/04-the-self/overview' },
								{ label: '4.1 The Self', slug: 'chapters/04-the-self/4-1-the-self' },
								{ label: '4.2 One Self or Many?', slug: 'chapters/04-the-self/4-2-one-self-many' },
								{ label: '4.3 The Soul', slug: 'chapters/04-the-self/4-3-the-soul' },
								{ label: '4.4 Conservative Self', slug: 'chapters/04-the-self/4-4-conservative-self' },
								{ label: '4.5 Exploitation', slug: 'chapters/04-the-self/4-5-exploitation' },
								{ label: '4.6 Self-Control', slug: 'chapters/04-the-self/4-6-self-control' },
							],
						},
						{
							label: '5. Individuality',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/05-individuality/overview' },
								{ label: '5.1 Circular Causality', slug: 'chapters/05-individuality/5-1-circular-causality' },
								{ label: '5.2 Unanswerable Questions', slug: 'chapters/05-individuality/5-2-unanswerable-questions' },
								{ label: '5.3 Traits', slug: 'chapters/05-individuality/5-3-traits' },
								{ label: '5.4 Personal Identity', slug: 'chapters/05-individuality/5-4-personal-identity' },
							],
						},
					],
				},
				{
					label: 'Part II: Mental Processes',
					collapsed: true,
					items: [
						{ label: '6. Insight and Introspection', slug: 'chapters/06-insight-introspection/overview' },
						{ label: '7. Problems and Goals', slug: 'chapters/07-problems-goals/overview' },
						{ label: '8. A Theory of Memory', slug: 'chapters/08-theory-of-memory/overview' },
						{ label: '9. Summaries', slug: 'chapters/09-summaries/overview' },
						{ label: '10. Papert\'s Principle', slug: 'chapters/10-paperts-principle/overview' },
					],
				},
				{
					label: 'Part III: Perception',
					collapsed: true,
					items: [
						{ label: '11. The Shape of Space', slug: 'chapters/11-shape-of-space/overview' },
						{ label: '12. Learning Meaning', slug: 'chapters/12-learning-meaning/overview' },
						{ label: '13. Seeing and Believing', slug: 'chapters/13-seeing-believing/overview' },
						{ label: '14. Reformulation', slug: 'chapters/14-reformulation/overview' },
						{ label: '15. Consciousness and Memory', slug: 'chapters/15-consciousness-memory/overview' },
					],
				},
				{
					label: 'Part IV: Emotion & Development',
					collapsed: true,
					items: [
						{ label: '16. Emotion', slug: 'chapters/16-emotion/overview' },
						{ label: '17. Development', slug: 'chapters/17-development/overview' },
						{ label: '18. Reasoning', slug: 'chapters/18-reasoning/overview' },
					],
				},
				{
					label: 'Part V: Language',
					collapsed: true,
					items: [
						{ label: '19. Words and Ideas', slug: 'chapters/19-words-ideas/overview' },
						{ label: '20. Context and Ambiguity', slug: 'chapters/20-context-ambiguity/overview' },
						{ label: '21. Trans-Frames', slug: 'chapters/21-trans-frames/overview' },
						{ label: '22. Expression', slug: 'chapters/22-expression/overview' },
						{ label: '23. Comparisons', slug: 'chapters/23-comparisons/overview' },
					],
				},
				{
					label: 'Part VI: Frames',
					collapsed: true,
					items: [
						{ label: '24. Frames', slug: 'chapters/24-frames/overview' },
						{ label: '25. Frame-Arrays', slug: 'chapters/25-frame-arrays/overview' },
						{ label: '26. Language-Frames', slug: 'chapters/26-language-frames/overview' },
					],
				},
				{
					label: 'Part VII: Mind & World',
					collapsed: true,
					items: [
						{ label: '27. Censors and Jokes', slug: 'chapters/27-censors-jokes/overview' },
						{ label: '28. The Mind and the World', slug: 'chapters/28-mind-world/overview' },
						{ label: '29. The Realms of Thought', slug: 'chapters/29-realms-of-thought/overview' },
						{ label: '30. Minds and Machines', slug: 'chapters/30-minds-machines/overview' },
					],
				},
				{
					label: 'Concepts',
					collapsed: true,
					items: [
						{ label: 'Agents', slug: 'concepts/agents' },
						{ label: 'Agencies', slug: 'concepts/agencies' },
						{ label: 'K-lines', slug: 'concepts/k-lines' },
					],
				},
				{
					label: 'Learning Paths',
					collapsed: true,
					items: [
						{ label: 'Foundations', slug: 'paths/foundations' },
					],
				},
			],
			customCss: [
				'./src/styles/custom.css',
			],
		}),
	],
});
