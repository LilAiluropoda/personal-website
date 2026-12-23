<script context="module" lang="ts">
	export function mapping(lst: string[]) {
		const mapper = new Map([
			// Language
			['C', 'C'],
			['C++', 'CPP'],
			['Java', 'Java'],
			['Python', 'Python'],
			['TypeScript', 'TypeScript'],
			['VBA', 'VBA'],
			['Shell', 'Bash'],
			['Scala', 'Scala'],
			['Lua', 'Lua'],
			['Powershell', 'Powershell'],
			['SQL', 'SQL'],
			['HTML', 'HTML5'],
			['CSS', 'CSS3'],
			['Tailwind CSS', 'Tailwind'],
			// Dev Env
			['Arch Linux', 'Arch'],
			['Git', 'Git'],
			['Vim', 'Vim'],
			['VS Code', 'VSCode'],
			['IntelliJ IDEA', 'IntelliJ'],
			// Web dev
			['SvelteKit', 'Svelte'],
			['AngularJS', 'AngularJS'],
			['NextJS', 'NextJS'],
			['Vite.js', 'Vite'],
			['Flask', 'Flask'],
			['FastAPI', 'FastAPI'],
			['ClickHouse', 'ClickHouse'],
			['AWS', 'AWS'],
			['Azure', 'Azure'],
			['PostgreSQL', 'PostgresSQL'],
			// ML
			['PyTorch', 'PyTorch'],
			['SciKit-Learn', 'SKLearn'],
			['Pandas', 'Pandas'],
			['Matplotlib', 'Matplotlib'],
			['Selenium', 'Selenium'],
			['LangChain', 'Meme'],
			['OpenAI SDK', 'OpenAI'],
			// Finance
			['Bloomberg Terminal', 'Meme'],
			['Refinitiv', 'Meme'],
			['OpenMetadata', 'Meme']
		]);

		let res = new Map();
		lst.forEach((x) => {
			res.set(x, `/images/about/techstack/${mapper.get(x)}.svg`);
		});
		return res;
	}
</script>
