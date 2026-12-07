import React from 'react';

export default function CVPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 py-10 px-4 sm:px-8 font-sans antialiased selection:bg-orange-500 selection:text-white">
      <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        
        {/* En-tête */}
        <header className="p-8 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-800 flex flex-col sm:flex-row items-center gap-6">
          {/* Place ta photo dans le dossier /public/avatar.jpg */}
          <img
            src="/avatar.jpg"
            alt="Photo de profil de Pascal Blondel"
            width={128}
            height={128}
            className="w-32 h-32 rounded-full object-cover border-4 border-orange-400/80 shrink-0"
          />
          <div className="text-center sm:text-left">
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Pascal Blondel
            </h1>
            <p className="mt-2 inline-block px-3 py-1 rounded-full text-sm font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20">
              Recherche un stage en développement à partir du 15/03/27
            </p>
            <p className="mt-3 text-slate-300 text-sm leading-relaxed max-w-2xl">
              Étudiant en 3e année d&apos;informatique à l&apos;IUT de Lens, je nourris un profond intérêt pour la cybersécurité ainsi que pour la programmation.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3">
          
          {/* Colonne latérale (Contact, Compétences, Qualités, Langues) */}
          <aside className="p-6 bg-slate-900/50 border-b md:border-b-0 md:border-r border-slate-800 space-y-8">
            
            {/* Contact */}
            <section aria-labelledby="contact-heading">
              <h2 id="contact-heading" className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-3">
                Contact
              </h2>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>📞 +33 7 81 42 56 17</li>
                <li>
                  ✉️{' '}
                  <a href="mailto:pascalblondel62@gmail.com" className="hover:text-orange-400 underline underline-offset-4">
                    pascalblondel62@gmail.com
                  </a>
                </li>
                <li>📍 62232 Annezin</li>
                <li>
                  🌐{' '}
                  <a
                    href="https://piiwix.github.io/Portfolio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-orange-400 underline underline-offset-4"
                  >
                    piiwix.github.io/Portfolio
                  </a>
                </li>
              </ul>
            </section>

            {/* Compétences */}
            <section aria-labelledby="skills-heading">
              <h2 id="skills-heading" className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-3">
                Compétences
              </h2>
              <div className="space-y-4 text-sm">
                <div>
                  <h3 className="font-semibold text-white mb-1">Langages</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {['C', 'C++', 'Java', 'Lua'].map((skill) => (
                      <span key={skill} className="px-2 py-0.5 bg-slate-800 rounded text-xs text-slate-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">Développement Web</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {['HTML5', 'CSS3', 'PHP', 'Next.js'].map((skill) => (
                      <span key={skill} className="px-2 py-0.5 bg-slate-800 rounded text-xs text-slate-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">Bases de données & Outils</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {['SQL / T-SQL', 'PostgreSQL', 'MongoDB', 'Neo4j', 'Git', 'Linux'].map((skill) => (
                      <span key={skill} className="px-2 py-0.5 bg-slate-800 rounded text-xs text-slate-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Qualités & Langues */}
            <section aria-labelledby="soft-heading" className="space-y-4 text-sm">
              <div>
                <h2 id="soft-heading" className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-2">
                  Qualités
                </h2>
                <p className="text-slate-300">Esprit d&apos;équipe, patient, autodidacte</p>
              </div>
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-2">
                  Langue
                </h2>
                <p className="text-slate-300">Anglais — Niveau B2</p>
              </div>
            </section>
          </aside>

          {/* Colonne principale (Expériences, Projets, Formation) */}
          <div className="p-6 sm:p-8 md:col-span-2 space-y-8">
            
            {/* Expériences */}
            <section aria-labelledby="exp-heading">
              <h2 id="exp-heading" className="text-lg font-bold text-white border-b border-slate-800 pb-2 mb-4">
                Expériences Professionnelles & Académiques
              </h2>
              <div className="space-y-5">
                <article>
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <h3 className="font-bold text-orange-400">Développeur Base de Données (Stage)</h3>
                    <span className="text-xs text-slate-400">2026</span>
                  </div>
                  <p className="text-sm font-medium text-slate-300">Centre hospitalier de Lens</p>
                  <ul className="mt-1.5 list-disc list-inside text-sm text-slate-400 space-y-1">
                    <li>Mise en place d&apos;une base de données et d&apos;un script en Transact-SQL dédiés au suivi des mouvements des patients (sorties, transferts).</li>
                  </ul>
                </article>

                <article>
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <h3 className="font-bold text-orange-400">Réalisation de projets en groupe</h3>
                    <span className="text-xs text-slate-400">2024 – 2026</span>
                  </div>
                  <p className="text-sm font-medium text-slate-300">IUT de Lens</p>
                  <ul className="mt-1.5 list-disc list-inside text-sm text-slate-400 space-y-1">
                    <li>Développement d&apos;un jeu d&apos;échecs et d&apos;un calendrier en Java (JavaFX, HTML/CSS).</li>
                    <li>Création d&apos;une base de données (PostgreSQL) et d&apos;un site web (HTML/CSS) pour une entreprise.</li>
                  </ul>
                </article>

                <article>
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <h3 className="font-bold text-orange-400">Stage d&apos;observation en 3ème</h3>
                    <span className="text-xs text-slate-400">2020</span>
                  </div>
                  <p className="text-sm font-medium text-slate-300">Mission Locale de Béthune</p>
                  <ul className="mt-1.5 list-disc list-inside text-sm text-slate-400 space-y-1">
                    <li>Installation d&apos;un serveur Linux (WordPress, notions de routage réseau).</li>
                  </ul>
                </article>
              </div>
            </section>

            {/* Projets personnels */}
            <section aria-labelledby="projects-heading">
              <h2 id="projects-heading" className="text-lg font-bold text-white border-b border-slate-800 pb-2 mb-4">
                Projets Personnels & Cybersécurité
              </h2>
              <div className="space-y-4">
                <article>
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <h3 className="font-bold text-white">Moteur d&apos;exécution Lua pour Garry&apos;s Mod (C++)</h3>
                    <span className="text-xs text-slate-400">2020 – 2024</span>
                  </div>
                  <p className="text-sm text-slate-400 mt-1">
                    Manipulation mémoire, reverse engineering et injection de code.
                  </p>
                </article>

                <article>
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <h3 className="font-bold text-white">Développement & vente de scripts sur mesure</h3>
                    <span className="text-xs text-slate-400">2021 – 2023</span>
                  </div>
                  <p className="text-sm text-slate-400 mt-1">
                    Création de scripts adaptés aux besoins clients sur différents jeux (ex. FiveM en C++, Lua, HTML/CSS).
                  </p>
                </article>

                <article>
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <h3 className="font-bold text-white">Étude de sécurité sur le jeu AssaultCube</h3>
                    <span className="text-xs text-slate-400">2020 – 2021</span>
                  </div>
                  <p className="text-sm text-slate-400 mt-1">
                    Apprentissage de la sécurité offensive : reverse engineering, analyse mémoire, assembleur en C++, hooking et utilisation d&apos;IDA.
                  </p>
                </article>
              </div>
            </section>

            {/* Formation */}
            <section aria-labelledby="edu-heading">
              <h2 id="edu-heading" className="text-lg font-bold text-white border-b border-slate-800 pb-2 mb-3">
                Formation
              </h2>
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <div>
                  <h3 className="font-bold text-white">BUT Informatique (3e année)</h3>
                  <p className="text-sm text-slate-400">IUT de Lens</p>
                </div>
                <span className="text-xs text-slate-400">En cours</span>
              </div>
            </section>

          </div>
        </div>
      </div>
    </main>
  );
}