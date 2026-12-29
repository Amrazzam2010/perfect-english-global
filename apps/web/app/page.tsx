const hubs=['Student Learning Hub','AI Personal Tutor','Speaking Lab','Assessment Centre','CEFR Learning Path','Progress Analytics','Teacher Dashboard'];
export default function Home(){return <main className="mx-auto max-w-6xl p-6">
<header className="rounded-3xl bg-navy p-8 text-white"><p className="text-gold font-bold">PERFECT ENGLISH GLOBAL</p>
<h1 className="text-4xl font-black">Learn. Practice. Improve. Achieve.</h1>
<p>To empower learners worldwide to communicate confidently in English through personalized learning, intelligent assessment, and measurable progress.</p></header>
<section aria-label="Learning hubs" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
{hubs.map(h=><article key={h} className="rounded-2xl border-2 border-teal/40 bg-white p-5"><h2 className="font-bold">{h}</h2></article>)}
</section></main>}
