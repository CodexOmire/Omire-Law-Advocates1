import React from 'react';

const LogoPreview = () => {
  const concepts = [
    {
      id: 1,
      name: "Classic Legal",
      file: "/logo-concept-1-classic.svg",
      description: "Traditional approach with scales of justice integrated into the O, pillars, and shield outline. Gold accents emphasize prestige.",
      style: "Classic & Authoritative"
    },
    {
      id: 2,
      name: "Serif Elegance",
      file: "/logo-concept-2-serif.svg",
      description: "Sophisticated serif styling with architectural details. Professional text lockup with vertical divider for formal presentations.",
      style: "Elegant & Professional"
    },
    {
      id: 3,
      name: "Shield Crest",
      file: "/logo-concept-3-shield.svg",
      description: "Heraldic shield design conveying protection and defense. OLA monogram prominently displayed in white with gold accents.",
      style: "Traditional & Protective"
    },
    {
      id: 4,
      name: "Modern Minimal",
      file: "/logo-concept-4-minimal.svg",
      description: "Clean contemporary design with geometric balance symbol. Represents stability and justice through simple forms.",
      style: "Contemporary & Clean"
    },
    {
      id: 5,
      name: "Pillars of Justice",
      file: "/logo-concept-5-pillar.svg",
      description: "Three architectural pillars representing OLA. Strong foundation metaphor with 'Pillars of Justice' tagline.",
      style: "Architectural & Strong"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            OLA Law Firm Logo Concepts
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Five professional logo designs emphasizing legal authority, trust, and excellence.
            Each concept follows legal industry best practices with navy blue and gold colors.
          </p>
        </div>

        {/* Logo Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {concepts.map((concept) => (
            <div
              key={concept.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Logo Display */}
              <div className="bg-gradient-to-br from-slate-50 to-white p-12 flex items-center justify-center border-b border-slate-200">
                <img
                  src={concept.file}
                  alt={concept.name}
                  className="max-w-full h-auto"
                />
              </div>

              {/* Concept Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-slate-900">
                    Concept {concept.id}: {concept.name}
                  </h3>
                  <span className="text-xs font-semibold px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
                    {concept.style}
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {concept.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Design Notes */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Design Philosophy</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-slate-900 mb-2 flex items-center">
                <span className="w-2 h-2 bg-blue-900 rounded-full mr-2"></span>
                Color Psychology
              </h3>
              <p className="text-slate-600 text-sm">
                Navy blue conveys trust, authority, and professionalism. Gold accents represent excellence, prestige, and success.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2 flex items-center">
                <span className="w-2 h-2 bg-amber-600 rounded-full mr-2"></span>
                Legal Symbolism
              </h3>
              <p className="text-slate-600 text-sm">
                Incorporates scales of justice, pillars, shields, and architectural elements that resonate with legal tradition.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2 flex items-center">
                <span className="w-2 h-2 bg-blue-900 rounded-full mr-2"></span>
                Versatility
              </h3>
              <p className="text-slate-600 text-sm">
                All designs work in full color, black and white, and at various sizes from business cards to billboards.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2 flex items-center">
                <span className="w-2 h-2 bg-amber-600 rounded-full mr-2"></span>
                Professional Standards
              </h3>
              <p className="text-slate-600 text-sm">
                No animations or decorative elements. Clean, static designs suitable for all professional contexts and print materials.
              </p>
            </div>
          </div>
        </div>

        {/* Comparison View */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Side-by-Side Comparison</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {concepts.map((concept) => (
              <div key={concept.id} className="text-center">
                <div className="bg-slate-50 rounded-lg p-4 mb-2 border border-slate-200">
                  <img
                    src={concept.file}
                    alt={concept.name}
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-xs font-medium text-slate-700">Concept {concept.id}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Background Tests */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Background Compatibility Tests</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {/* White background */}
            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-3">White Background</h3>
              <div className="bg-white p-6 rounded-lg border border-slate-200 flex items-center justify-center">
                <img src="/logo-concept-2-serif.svg" alt="Logo on white" className="h-16" />
              </div>
            </div>
            {/* Dark background */}
            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-3">Dark Background</h3>
              <div className="bg-slate-900 p-6 rounded-lg flex items-center justify-center">
                <img src="/logo-concept-2-serif.svg" alt="Logo on dark" className="h-16" />
              </div>
            </div>
            {/* Colored background */}
            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-3">Colored Background</h3>
              <div className="bg-blue-50 p-6 rounded-lg flex items-center justify-center">
                <img src="/logo-concept-2-serif.svg" alt="Logo on colored" className="h-16" />
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 border border-blue-100">
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Next Steps</h2>
          <p className="text-slate-700 mb-4">
            Please review these concepts and let me know which direction resonates with your vision for OLA Law Firm.
            I can refine any design, combine elements from multiple concepts, or explore new variations based on your feedback.
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-2 bg-white rounded-lg text-sm font-medium text-slate-700 border border-slate-200">
              Concept refinement available
            </span>
            <span className="px-4 py-2 bg-white rounded-lg text-sm font-medium text-slate-700 border border-slate-200">
              Color variations possible
            </span>
            <span className="px-4 py-2 bg-white rounded-lg text-sm font-medium text-slate-700 border border-slate-200">
              File formats: SVG, PNG, PDF
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoPreview;
