import CharacterCard from "./CharacterCard";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 p-8 text-white">
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-blue-600/30 blur-3xl"></div>
      <div className="absolute top-1/2 -right-40 h-96 w-96 rounded-full bg-purple-600/30 blur-3xl"></div>
      <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-orange-600/20 blur-3xl"></div>

      <div className="relative z-10">
        <h1 className="mb-2 text-center text-4xl font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-orange-400">
          FANTASTIC FOUR
        </h1>
        <p className="mb-10 text-center text-sm font-medium text-slate-400 uppercase tracking-widest">
          Marvel Superhero Roster
        </p>

        <div className="mx-auto max-w-6xl grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <CharacterCard
            name="Mister Fantastic"
            type="Superhero"
            power="Elasticity & Genius Intellect"
            level={92}
            theme="blue"
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThfnCdE_Ef7982yIUvJTR5anVLiKDDNWnmw5sHGCaYvw&s=10"
          />

          <CharacterCard
            name="Invisible Woman"
            type="Superhero"
            power="Invisibility & Force Fields"
            level={95}
            theme="purple"
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIpBpLyVDnq0EdDve2tuby5Lv6duE-CaYbCCf_RY60Wg&s=10"
          />

          <CharacterCard
            name="Human Torch"
            type="Superhero"
            power="Pyrokinesis & Flight"
            level={88}
            theme="red"
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFZ8znXAqtVrX1fB6FRh2GZxBv9yIg0ecYTXBu1mzcpw&s=10"
          />

          <CharacterCard
            name="The Thing"
            type="Superhero"
            power="Superhuman Strength & Durability"
            level={90}
            theme="orange"
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHyDkTIKmxwYwT6k_L3q86i_R85Y_Id6IvQV8H1sWfVg&s"
          />
        </div>
      </div>
    </main>
  );
}