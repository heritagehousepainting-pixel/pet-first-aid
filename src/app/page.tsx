import Link from 'next/link';

export default function Home() {
  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="text-center py-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-emergency/20 rounded-full mb-4 pulse-emergency">
          <span className="text-3xl">🐾</span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-text-primary">PetFirstAid</h1>
        <p className="text-text-secondary mt-2">Emergency first-aid for your furry friends</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Link href="/checker" className="card flex flex-col items-center justify-center py-6 active:scale-95 transition-transform">
          <span className="text-3xl mb-2">🔍</span>
          <span className="font-semibold text-text-primary">Symptom Checker</span>
          <span className="text-xs text-text-secondary mt-1">Find what to do</span>
        </Link>
        
        <Link href="/contacts" className="card flex flex-col items-center justify-center py-6 active:scale-95 transition-transform">
          <span className="text-3xl mb-2">📞</span>
          <span className="font-semibold text-text-primary">Vet Contacts</span>
          <span className="text-xs text-text-secondary mt-1">One-tap calling</span>
        </Link>
        
        <Link href="/kit" className="card flex flex-col items-center justify-center py-6 active:scale-95 transition-transform">
          <span className="text-3xl mb-2">🧰</span>
          <span className="font-semibold text-text-primary">Emergency Kit</span>
          <span className="text-xs text-text-secondary mt-1">Be prepared</span>
        </Link>
        
        <a 
          href="https://www.google.com/maps/search/emergency+vet+near+me" 
          target="_blank" 
          rel="noopener noreferrer"
          className="card flex flex-col items-center justify-center py-6 active:scale-95 transition-transform"
        >
          <span className="text-3xl mb-2">🚨</span>
          <span className="font-semibold text-text-primary">Emergency Vets</span>
          <span className="text-xs text-text-secondary mt-1">Find nearby</span>
        </a>
      </div>

      {/* Offline Badge */}
      <div className="card bg-safe/10 border border-safe/30">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📴</span>
          <div>
            <p className="font-semibold text-safe">Offline Ready</p>
            <p className="text-sm text-text-secondary">This app works without internet - critical for emergencies</p>
          </div>
        </div>
      </div>

      {/* Emergency Warning */}
      <div className="card bg-emergency/10 border border-emergency/30">
        <div className="flex items-start gap-3">
          <span className="text-2xl">⚠️</span>
          <div>
            <p className="font-semibold text-emergency">In an emergency?</p>
            <p className="text-sm text-text-secondary mt-1">
              If your pet is unconscious, bleeding heavily, or having difficulty breathing, 
              skip the app and head to your nearest emergency vet immediately.
            </p>
          </div>
        </div>
      </div>

      {/* Common Emergencies */}
      <div>
        <h2 className="font-heading text-xl font-semibold mb-4">Common Emergencies</h2>
        <div className="space-y-3">
          {[
            { icon: '🩸', label: 'Bleeding', desc: 'Apply pressure, do not remove objects' },
            { icon: '😰', label: 'Choking', desc: 'Check mouth, back blows if needed' },
            { icon: '☠️', label: 'Poisoning', desc: 'Call vet immediately, don\'t induce vomiting' },
            { icon: '🌡️', label: 'Heatstroke', desc: 'Cool gradually, never use ice' },
          ].map((item) => (
            <Link 
              key={item.label}
              href="/checker"
              className="card flex items-center gap-4 active:scale-[0.99] transition-transform"
            >
              <span className="text-2xl">{item.icon}</span>
              <div>
                <p className="font-semibold text-text-primary">{item.label}</p>
                <p className="text-xs text-text-secondary">{item.desc}</p>
              </div>
              <span className="ml-auto text-text-secondary">→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
