/*
 * All website content lives here. Edit this file to update the site —
 * no build step needed. Dates use "YYYY-MM" (or "YYYY-MM-DD") so the site
 * can sort entries and flag upcoming events automatically.
 *
 * Languages: any text can be a plain string (same in every language) or
 * { en: "...", ca: "..." }. Missing translations fall back to English.
 * Interface labels (buttons, menus...) live in assets/js/i18n.js.
 */
window.SITE = {
  person: {
    name: "Llorenç Balada Gaggioli",
    shortName: "LLBG",
    role: { en: "Marie Skłodowska-Curie PhD Fellow", ca: "Investigador predoctoral Marie Skłodowska-Curie" },
    // The sentence under the name in the hero.
    tagline: {
      en: "Finding the limits of quantum systems, and the protocols that reach them.",
      ca: "Trobo els límits dels sistemes quàntics, i els protocols que hi arriben."
    },
    affiliations: [
      { name: "CTU Prague", detail: { en: "Optimization group, AIC", ca: "Grup d'Optimització, AIC" }, url: "https://www.aic.fel.cvut.cz/research-areas/optimization" },
      { name: "LAAS-CNRS", detail: { en: "POP group, Toulouse", ca: "Grup POP, Tolosa" }, url: "https://www.laas.fr/en/teams/pop/" },
      { name: "TENORS", detail: { en: "MSCA Doctoral Network", ca: "Xarxa doctoral MSCA" }, url: "https://tenors-network.eu/" }
    ],
    email: "llorenc.balada.gaggioli@fel.cvut.cz",
    photo: "assets/img/profile.jpg",
    links: {
      scholar: "https://scholar.google.com/citations?hl=en&user=3zhaXhgAAAAJ",
      github: "https://github.com/llorebaga",
      linkedin: "https://www.linkedin.com/in/lloren%C3%A7/",
      cv: "assets/docs/CV_Llorenc_Balada_Gaggioli.pdf"
    },
    cvUpdated: "2026-10", // shown next to the CV button
    address: {
      en: ["Office KN:E-302", "Karlovo náměstí 13", "Praha 2, Czech Republic"],
      ca: ["Despatx KN:E-302", "Karlovo náměstí 13", "Praga 2, República Txeca"]
    }
  },

  about: {
    en: [
      "In October 2024 I started my PhD as part of the <a href=\"https://tenors-network.eu/\">TENORS</a> project (Marie Skłodowska-Curie Doctoral Network), working on quantum optimal control under the supervision of Jakub Mareček, Didier Henrion and Milan Korda. I am part of the Optimization group at the <a href=\"https://www.aic.fel.cvut.cz/\">AIC</a> (Artificial Intelligence Centre) in Prague, and during 2025 I have also been part of the <a href=\"https://www.laas.fr/en/teams/pop/\">Polynomial Optimization group</a> at LAAS, Toulouse."
    ],
    ca: [
      "L'octubre de 2024 vaig començar el doctorat dins del projecte <a href=\"https://tenors-network.eu/\">TENORS</a> (xarxa doctoral Marie Skłodowska-Curie), on treballo en control òptim quàntic sota la supervisió de Jakub Mareček, Didier Henrion i Milan Korda. Formo part del grup d'Optimització de l'<a href=\"https://www.aic.fel.cvut.cz/\">AIC</a> (Centre d'Intel·ligència Artificial) de Praga i, durant el 2025, també he format part del <a href=\"https://www.laas.fr/en/teams/pop/\">grup d'Optimització Polinòmica</a> del LAAS, a Tolosa."
    ]
  },

  research: {
    en: "How good can a quantum device possibly be? Optimizers find good pulses, gates and factories, but cannot tell whether better ones exist. I use <strong>optimization</strong> to answer that question with proofs: <strong>limits</strong> that nothing can beat, and <strong>protocols</strong> that provably reach them. I do this at every level, from control pulses to gates to fault-tolerant magic-state factories. I also develop the optimization methods themselves, <strong>polynomial optimization</strong> and <strong>low-rank structure</strong>, so that these proofs scale to large systems.",
    ca: "Com de bo pot arribar a ser un dispositiu quàntic? Els optimitzadors troben bons polsos, portes i fàbriques, però no poden dir si n'hi ha de millors. Faig servir l'<strong>optimització</strong> per respondre aquesta pregunta amb proves: <strong>límits</strong> que res no pot superar i <strong>protocols</strong> que hi arriben de manera demostrable. Ho faig a cada nivell, des dels polsos de control fins a les portes i les fàbriques d'estats màgics tolerants a errors. També desenvolupo els mateixos mètodes d'optimització, l'<strong>optimització polinòmica</strong> i l'<strong>estructura de rang baix</strong>, perquè aquestes proves escalin a sistemes grans."
  },

  news: [
    { date: "2026-12", kind: "preprint", paper: "RSPOP", text: {
      en: "New preprint: <em>Restoring sparsity in polynomial optimization</em>.",
      ca: "Nou preprint: <em>Restoring sparsity in polynomial optimization</em>." } },
    { date: "2026-11", kind: "preprint", paper: "MSC", text: {
      en: "New preprint with Jakub Mareček: <em>The limits of magic-state cultivation</em>.",
      ca: "Nou preprint amb Jakub Mareček: <em>The limits of magic-state cultivation</em>." } },
    { date: "2026-11", kind: "published", paper: "LR2Q", text: {
      en: "Published in APS Open Science: <em>Low-rank geometry of two-qubit gates</em>.",
      ca: "Publicat a APS Open Science: <em>Low-rank geometry of two-qubit gates</em>." } },
    { date: "2026-10", kind: "preprint", paper: "MSD", text: {
      en: "New preprint with Jakub Mareček: <em>The limits of magic-state distillation</em>.",
      ca: "Nou preprint amb Jakub Mareček: <em>The limits of magic-state distillation</em>." } },
    { date: "2026-10", kind: "preprint", paper: "RCS", text: {
      en: "New preprint: <em>Time-optimal robust quantum control for partially known errors</em>.",
      ca: "Nou preprint: <em>Time-optimal robust quantum control for partially known errors</em>." } },
    { date: "2026-06", kind: "preprint", paper: "RCQC", text: {
      en: "New preprint with Younes Naceur: <em>Reachability and optimal-time certificates for quantum control</em>.",
      ca: "Nou preprint amb Younes Naceur: <em>Reachability and optimal-time certificates for quantum control</em>." } },
    { date: "2026-04", kind: "preprint", paper: "ComPOP", text: {
      en: "New preprint with Didier Henrion and Milan Korda: <em>Composition and tensor train structure in polynomial optimization</em>.",
      ca: "Nou preprint amb Didier Henrion i Milan Korda: <em>Composition and tensor train structure in polynomial optimization</em>." } },
    { date: "2026-04", kind: "preprint", paper: "LR2Q", text: {
      en: "New preprint: <em>Low-rank geometry of two-qubit gates</em>.",
      ca: "Nou preprint: <em>Low-rank geometry of two-qubit gates</em>." } }
  ],

  // Research areas in the research map, drawn as a Venn diagram: one circle per topic, its centre at
  // `angle` degrees from the middle (0 = right, 90 = down), its name (mapLabel lines) near its rim, towards `labelAngle`.
  // Each paper sits in the region of exactly the topics it lists. The `hub` topic is the label where
  // all circles meet; with all: true it stands for every paper (papers do not list it).
  topics: {
    limits: {
      hub: true,
      all: true,
      name: { en: "Limits of Quantum Systems", ca: "Límits dels sistemes quàntics" },
      mapLabel: { en: ["Limits of", "quantum", "systems"], ca: ["Límits dels", "sistemes", "quàntics"] },
      blurb: {
        en: "The question behind every paper: what is the best a quantum system can possibly do? Optimization answers it with proofs, limits nothing can beat and protocols that reach them, from control pulses to gates to fault-tolerant factories.",
        ca: "La pregunta darrere de cada article: què és el millor que pot arribar a fer un sistema quàntic? L'optimització hi respon amb proves, límits que res no pot superar i protocols que hi arriben, des dels polsos de control fins a les portes i les fàbriques tolerants a errors."
      }
    },
    qc: {
      angle: -150,
      labelAngle: -118,
      color: "var(--blue)",
      name: { en: "Quantum Control", ca: "Control quàntic" },
      mapLabel: { en: ["Quantum", "Control"], ca: ["Control", "quàntic"] },
      blurb: {
        en: "Designing control pulses that steer quantum systems quickly and accurately, and proving how fast and how well any pulse can ever do it.",
        ca: "Dissenyar polsos de control que guien sistemes quàntics de manera ràpida i precisa, i demostrar com de ràpid i com de bé ho pot arribar a fer qualsevol pols."
      }
    },
    po: {
      angle: -30,
      labelAngle: -62,
      color: "var(--green)",
      name: { en: "Polynomial Optimization", ca: "Optimització polinòmica" },
      mapLabel: { en: ["Polynomial", "Optimization"], ca: ["Optimització", "polinòmica"] },
      blurb: {
        en: "Moment–SOS hierarchies: convex relaxations that give globally optimal solutions and certified bounds, made to scale by exploiting structure such as low rank.",
        ca: "Jerarquies de moments–SOS: relaxacions convexes que donen solucions òptimes globals i cotes certificades, i que escalen aprofitant estructura com el rang baix."
      }
    },
    qcomp: {
      angle: 90,
      color: "var(--coral)",
      name: { en: "Quantum Computing", ca: "Computació quàntica" },
      mapLabel: { en: ["Quantum", "Computing"], ca: ["Computació", "quàntica"] },
      blurb: {
        en: "Gates and fault tolerance: how hard an entangling gate really is, and how few noisy ingredients a magic-state factory can get away with.",
        ca: "Portes i tolerància a errors: com de difícil és de debò una porta entrellaçadora, i amb quants pocs ingredients sorollosos pot funcionar una fàbrica d'estats màgics."
      }
    }
  },

  // Structured view of the PhD research map: the central question, the six research questions
  // (each tied to one or two topics above), the specific question & takeaway of each paper,
  // and the conceptual / methodological links between papers.
  researchMap: {
    central: {
      question: {
        en: "How good can a quantum device possibly be?",
        ca: "Com de bo pot arribar a ser un dispositiu quàntic?"
      },
      subtitle: {
        en: "Certified limits nothing can beat, and protocols that provably reach them.",
        ca: "Límits certificats que res no pot superar i protocols que hi arriben de manera demostrable."
      }
    },
    topicOrder: ["po", "qc", "qcomp"],
    topicSub: {
      po: { en: "Scaling global proofs", ca: "Escalar les proves globals" },
      qc: { en: "Pulses, speed limits & noise", ca: "Polsos, límits de velocitat i soroll" },
      qcomp: { en: "Gates & magic-state factories", ca: "Portes i fàbriques d'estats màgics" }
    },
    // Ordered top-to-bottom so bridge questions sit between their two topics
    // and connected papers stay close together along the right-hand link rail.
    questions: [
      {
        id: "q-scale-po",
        topics: ["po"],
        question: {
          en: "How can global optimization proofs scale to thousands of variables?",
          ca: "Com poden escalar les proves d'optimització global a milers de variables?"
        },
        papers: ["RSPOP", "ComPOP", "LRPOP"]
      },
      {
        id: "q-optimal-pulses",
        topics: ["po", "qc"],
        question: {
          en: "What is the best control pulse, and the shortest time possible?",
          ca: "Quin és el millor pols de control, i el temps més curt possible?"
        },
        papers: ["QCPOP", "UGS", "RCQC"]
      },
      {
        id: "q-manybody",
        topics: ["qc"],
        question: {
          en: "How do we control quantum systems too big to write down?",
          ca: "Com controlem sistemes quàntics massa grans per escriure'ls?"
        },
        papers: ["TEMPO"]
      },
      {
        id: "q-noise",
        topics: ["qc"],
        question: {
          en: "How do we steer around noise and cancel errors fast?",
          ca: "Com esquivem el soroll i cancel·lem els errors ràpidament?"
        },
        papers: ["RCS", "RSE"]
      },
      {
        id: "q-gates",
        topics: ["qc", "qcomp"],
        question: {
          en: "How hard is an entangling gate compared to local gates?",
          ca: "Com de difícil és una porta entrellaçadora respecte de les locals?"
        },
        papers: ["LR2Q"]
      },
      {
        id: "q-magic",
        topics: ["qcomp"],
        question: {
          en: "How few noisy resources does a magic-state factory need?",
          ca: "Quants pocs recursos sorollosos necessita una fàbrica d'estats màgics?"
        },
        papers: ["MSD", "MSC"]
      }
    ],
    paperSummary: {
      RSPOP: {
        question: {
          en: "What if a few global constraints destroy a problem's sparsity?",
          ca: "I si unes poques restriccions globals destrueixen l'esparsitat d'un problema?"
        },
        answer: {
          en: "Elimination-guided lifting restores sparsity with provably near-optimal treewidth, certifying bounds on power networks and sphere problems past 1,000 variables.",
          ca: "L'aixecament guiat per eliminació restaura l'esparsitat amb amplada d'arbre gairebé òptima, certificant cotes en xarxes elèctriques i problemes a l'esfera de més de 1.000 variables."
        }
      },
      LRPOP: {
        question: {
          en: "What if a large polynomial has low tensor rank?",
          ca: "I si un polinomi gran té un rang tensorial baix?"
        },
        answer: {
          en: "SDP block sizes follow the CP rank instead of the variable count, certifying global optima for thousands of variables.",
          ca: "La mida dels blocs SDP segueix el rang CP en lloc del nombre de variables, certificant òptims globals per a milers de variables."
        }
      },
      ComPOP: {
        question: {
          en: "What if a function is computed step by step, like a chain?",
          ca: "I si una funció es calcula pas a pas, com una cadena?"
        },
        answer: {
          en: "State-lifting moment hierarchies exploit tensor-train structure to certify bounds across hundreds or a thousand variables.",
          ca: "Jerarquies de moments amb estats aprofiten l'estructura de tren de tensors per certificar cotes fins a un miler de variables."
        }
      },
      QCPOP: {
        question: {
          en: "Can we find globally optimal control pulses in one run?",
          ca: "Podem trobar polsos de control globalment òptims en una sola execució?"
        },
        answer: {
          en: "Recasts quantum control as polynomial optimization, avoiding local-optima traps with up to 1,000× fewer runs.",
          ca: "Reformula el control quàntic com a optimització polinòmica i evita els òptims locals amb acceleracions de fins a 1.000 cops."
        }
      },
      UGS: {
        question: {
          en: "Can certified gate synthesis use much smaller polynomials?",
          ca: "La síntesi certificada de portes pot fer servir polinomis molt més petits?"
        },
        answer: {
          en: "Uses the Magnus expansion to optimize over Hermitian generators instead of full unitaries, keeping global optimality guarantees.",
          ca: "Fa servir l'expansió de Magnus per optimitzar sobre generadors hermítics en lloc de les unitàries senceres, mantenint el certificat global."
        }
      },
      RCQC: {
        question: {
          en: "What fidelity and speed limit can real hardware achieve?",
          ca: "Quina fidelitat i límit de velocitat pot assolir un maquinari real?"
        },
        answer: {
          en: "Differential moment relaxations prove guaranteed upper bounds on fidelity and lower bounds on control time.",
          ca: "Les relaxacions diferencials de moments proven cotes superiors garantides de fidelitat i cotes inferiors de temps de control."
        }
      },
      TEMPO: {
        question: {
          en: "How do we simulate and optimize controlled many-body systems?",
          ca: "Com simulem i optimitzem sistemes controlats de molts cossos?"
        },
        answer: {
          en: "Matrix product operators with Magnus–Chebyshev time evolution scale gate synthesis beyond dense matrices.",
          ca: "Els operadors de producte de matrius amb evolució Magnus–Txebixov escalen la síntesi de portes més enllà de les matrius denses."
        }
      },
      RCS: {
        question: {
          en: "If we know the error class, how fast can a pulse cancel it?",
          ca: "Si coneixem la classe d'error, com de ràpid la pot cancel·lar un pols?"
        },
        answer: {
          en: "Evenly spaced energy ladders reach a proven speed limit, faster by √(d²+1) than when nothing is known about the error.",
          ca: "Les escales d'energia igualment espaiades assoleixen un límit de velocitat provat, √(d²+1) cops més ràpid que sense conèixer l'error."
        }
      },
      RSE: {
        question: {
          en: "How does random noise shape the optimal control path?",
          ca: "Com determina el soroll aleatori el camí de control òptim?"
        },
        answer: {
          en: "The random Schrödinger equation gives tight error bounds and turns noise minimization into geodesics on SU(n).",
          ca: "L'equació de Schrödinger aleatòria dona cotes ajustades i converteix la minimització de l'error en geodèsiques a SU(n)."
        }
      },
      LR2Q: {
        question: {
          en: "How far is an entangling two-qubit gate from local gates?",
          ca: "A quina distància és una porta entrellaçadora de les portes locals?"
        },
        answer: {
          en: "Maps Weyl-chamber complexity as distance to low-rank varieties: √iSWAP is closest, and local gates cap at 79.8% fidelity.",
          ca: "Cartografia la complexitat a la cambra de Weyl com a distància a varietats de rang baix: √iSWAP és la més propera, límit local del 79,8%."
        }
      },
      MSD: {
        question: {
          en: "What is the fewest noisy inputs magic-state distillation needs?",
          ca: "Quin és el mínim d'entrades sorolloses per a la destil·lació d'estats màgics?"
        },
        answer: {
          en: "Any stabilizer factory reduces to one stabilizer code: exactly 9 inputs for quadratic T, 8 for CCZ, and n ≥ 2d at order d.",
          ca: "Qualsevol fàbrica estabilitzadora es redueix a un sol codi: exactament 9 entrades per a T quadràtic, 8 per a CCZ i n ≥ 2d a ordre d."
        }
      },
      MSC: {
        question: {
          en: "Which faults slip past magic-state cultivation checks?",
          ca: "Quins errors s'escapen de les comprovacions del cultiu d'estats màgics?"
        },
        answer: {
          en: "One stabilizer code on the T gates bounds T-count, shows S-gate proxies tolerate ≤½ distance, and yields full-distance checks.",
          ca: "Un codi estabilitzador sobre les portes T acota el nombre de T, mostra que els substituts S toleren ≤½ de la distància i dona comprovacions òptimes."
        }
      }
    },
    // kind: "extends" (directed progression: from -> to) | "shared" (shared method or dual view: from <-> to)
    links: [
      {
        from: "RSPOP", to: "ComPOP", kind: "shared",
        short: { en: "Variable lifting for sparsity", ca: "Aixecament de variables per esparsitat" },
        detail: {
          en: "Both introduce auxiliary lifted variables so moment–SOS hierarchies stay sparse: ComPOP lifts intermediate chain states along tensor trains, while RSPOP lifts partial sums along an elimination order with tight treewidth guarantees.",
          ca: "Tots dos introdueixen variables auxiliars aixecades perquè les jerarquies de moments–SOS es mantinguin esparses: ComPOP aixeca estats intermedis al llarg de trens de tensors, mentre que RSPOP aixeca sumes parcials seguint un ordre d'eliminació amb garanties ajustades d'amplada d'arbre."
        }
      },
      {
        from: "RSPOP", to: "LRPOP", kind: "shared",
        short: { en: "Breaking dense POP bottlenecks", ca: "Trencar colls d'ampolla en POP" },
        detail: {
          en: "Both scale moment–SOS hierarchies far beyond dense relaxations: LRPOP shrinks SDP blocks via low-rank CP structure, while RSPOP splits global coupling constraints to restore small sparse cliques.",
          ca: "Tots dos fan escalar les jerarquies de moments–SOS molt més enllà de les relaxacions denses: LRPOP redueix els blocs SDP amb estructura CP de rang baix, mentre que RSPOP divideix les restriccions globals d'acoblament per restaurar cliques esparses petites."
        }
      },
      {
        from: "LRPOP", to: "ComPOP", kind: "shared",
        short: { en: "Tensor structures for POP", ca: "Estructures tensorials en POP" },
        detail: {
          en: "Two complementary ways to break the curse of dimensionality in moment–SOS hierarchies: canonical polyadic low rank (LRPOP) and tensor-train composition chains (ComPOP).",
          ca: "Dues maneres complementàries de trencar la maledicció de la dimensionalitat en jerarquies de moments–SOS: rang canònic poliàdic baix (LRPOP) i cadenes de composició en tren de tensors (ComPOP)."
        }
      },
      {
        from: "ComPOP", to: "QCPOP", kind: "extends",
        short: { en: "Scales control POPs", ca: "Escala el control en POP" },
        detail: {
          en: "ComPOP exploits the step-by-step chain structure of dynamical systems—applied directly to quantum optimal control—so polynomial-optimization proofs scale beyond small systems.",
          ca: "ComPOP aprofita l'estructura en cadena pas a pas dels sistemes dinàmics —aplicada directament al control òptim quàntic— perquè les proves d'optimització polinòmica escalin a sistemes més grans."
        }
      },
      {
        from: "QCPOP", to: "UGS", kind: "extends",
        short: { en: "Compact Magnus generators", ca: "Generadors de Magnus compactes" },
        detail: {
          en: "UGS builds on QCPOP by using the Magnus expansion to optimize over Hermitian generators instead of full unitaries, shrinking the polynomial while keeping global optimality certificates.",
          ca: "UGS parteix de QCPOP i fa servir l'expansió de Magnus per optimitzar sobre generadors hermítics en lloc de les unitàries senceres, reduint el polinomi sense perdre el certificat d'optimalitat global."
        }
      },
      {
        from: "QCPOP", to: "RCQC", kind: "extends",
        short: { en: "Continuous-time speed limits", ca: "Límits de velocitat en temps continu" },
        detail: {
          en: "Moves from discrete-time pulse optimization (QCPOP) to differential moment relaxations (RCQC) that rigorously certify reachability limits and minimum control times.",
          ca: "Passa de l'optimització de polsos en temps discret (QCPOP) a relaxacions diferencials de moments (RCQC) que certifiquen rigorosament límits d'assolibilitat i temps mínims de control."
        }
      },
      {
        from: "UGS", to: "TEMPO", kind: "shared",
        short: { en: "Magnus time evolution", ca: "Evolució amb Magnus" },
        detail: {
          en: "Both replace fine time-slicing with the Magnus expansion: UGS to keep polynomial gate synthesis compact, and TEMPO combined with MPOs to scale to many-body systems.",
          ca: "Tots dos substitueixen la discretització fina del temps per l'expansió de Magnus: UGS per mantenir compacta la síntesi polinòmica de portes, i TEMPO combinat amb MPO per escalar a molts cossos."
        }
      },
      {
        from: "ComPOP", to: "TEMPO", kind: "shared",
        short: { en: "1D tensor chains (TT / MPO)", ca: "Cadenes de tensors 1D (TT / MPO)" },
        detail: {
          en: "Both tame high-dimensional structure with a 1D chain of small tensors: tensor trains in polynomial optimization (ComPOP) and matrix product operators in many-body quantum control (TEMPO).",
          ca: "Tots dos domen l'alta dimensió amb una cadena 1D de tensors petits: trens de tensors en optimització polinòmica (ComPOP) i operadors de producte de matrius en control de molts cossos (TEMPO)."
        }
      },
      {
        from: "RCQC", to: "RCS", kind: "shared",
        short: { en: "Numerical vs. analytical speed limits", ca: "Límits de velocitat numèrics i analítics" },
        detail: {
          en: "Two routes to quantum speed limits: numerical moment certificates for arbitrary constrained hardware (RCQC) and analytical lower bounds for robust error cancellation (RCS).",
          ca: "Dues vies cap als límits de velocitat quàntics: certificats numèrics de moments per a maquinari amb restriccions (RCQC) i cotes inferiors analítiques per cancel·lar errors de forma robusta (RCS)."
        }
      },
      {
        from: "RCS", to: "RSE", kind: "shared",
        short: { en: "Static vs. stochastic noise", ca: "Soroll estàtic i estocàstic" },
        detail: {
          en: "Two complementary models of noisy control: time-optimal cancellation of partially known static error classes (RCS) vs. geometric steering through random noise on SU(n) (RSE).",
          ca: "Dos models complementaris de control amb soroll: cancel·lació en temps òptim de classes d'errors estàtics parcialment coneguts (RCS) i guiatge geomètric sota soroll aleatori a SU(n) (RSE)."
        }
      },
      {
        from: "RSE", to: "LR2Q", kind: "shared",
        short: { en: "Geometry of gate complexity", ca: "Geometria de la complexitat de portes" },
        detail: {
          en: "Both view quantum gates through geometry: Riemannian geodesics measuring noise-coupled complexity on SU(n) (RSE) and distances to determinantal varieties in the Weyl chamber (LR2Q).",
          ca: "Tots dos miren les portes quàntiques amb geometria: geodèsiques riemannianes que mesuren la complexitat acoblada al soroll a SU(n) (RSE) i distàncies a varietats determinantals a la cambra de Weyl (LR2Q)."
        }
      },
      {
        from: "UGS", to: "LR2Q", kind: "shared",
        short: { en: "Synthesizing vs. measuring gates", ca: "Sintetitzar i mesurar portes" },
        detail: {
          en: "UGS computes globally optimal control pulses to build a target gate, while LR2Q quantifies the intrinsic nonlocal difficulty of two-qubit gates themselves.",
          ca: "UGS calcula polsos de control globalment òptims per construir una porta objectiu, mentre que LR2Q quantifica la dificultat no local intrínseca de les portes de dos qubits."
        }
      },
      {
        from: "LRPOP", to: "LR2Q", kind: "shared",
        short: { en: "Low-rank structure thread", ca: "Fil de l'estructura de rang baix" },
        detail: {
          en: "The same low-rank mathematical lens across domains: low-rank tensor decompositions unlock scalable global optimization (LRPOP) and low-rank determinantal varieties map two-qubit gate complexity (LR2Q).",
          ca: "La mateixa lent matemàtica de rang baix en dos dominis: les descomposicions tensorials de rang baix fan escalar l'optimització global (LRPOP) i les varietats determinantals de rang baix cartografien la complexitat de portes (LR2Q)."
        }
      },
      {
        from: "MSD", to: "MSC", kind: "extends",
        short: { en: "Same single stabilizer code", ca: "Un mateix codi estabilitzador" },
        detail: {
          en: "MSD proves every stabilizer distillation factory reduces to one stabilizer code; MSC extends that exact code reduction to non-Clifford magic-state cultivation, directly linking both paradigms.",
          ca: "MSD demostra que tota fàbrica de destil·lació estabilitzadora es redueix a un sol codi estabilitzador; MSC estén aquesta reducció exacta al cultiu no Clifford i connecta directament tots dos paradigmes."
        }
      }
    ]
  },

  /*
   * Publications, newest first.
   * status: "published" | "accepted" | "preprint"   firstAuthor: true if I am first author
   * topics: keys from `topics` above; the paper sits between them on the research map
   * map: false keeps a paper off the research map (papers without topics are left off anyway)
   */
  publications: [
    {
      id: "RSPOP",
      title: "Restoring sparsity in polynomial optimization",
      cover: "assets/img/papers/RSPOP.webp",
      authors: ["Llorenç Balada Gaggioli"],
      venue: { en: "arXiv preprint", ca: "Preprint a arXiv" },
      date: "2026-12-11",
      status: "preprint",
      firstAuthor: true,
      topics: ["po"],
      links: { arxiv: "https://arxiv.org/abs/2612.18189" },
      plain: {
        hook: {
          en: "How do you recover sparsity when a single global constraint tangles every variable together?",
          ca: "Com recuperes l'esparsitat quan una sola restricció global entrellaça totes les variables?"
        },
        text: {
          en: [
            "Large polynomial optimization problems are often sparse: each variable interacts only with a few neighbours, which lets sparse moment–SOS hierarchies keep their matrices small and tractable. Yet a single global constraint—such as a budget, a power balance, or a normalization on a sphere—couples all variables at once, collapsing the sparse hierarchy back to the cost of the dense one.",
            "You can restore sparsity by introducing new variables that split the coupling constraint into short partial sums, but the resulting cost depends critically on how the pieces are chosen. By modelling the problem with a simple hub graph—the sparse core plus one hub vertex per coupling constraint—I prove two-sided bounds on the smallest treewidth any such lifting can achieve, and give an algorithm, elimination-guided lifting, that comes within at most one per coupling constraint of the lower bound.",
            "Unlike Lagrangian relaxations that weaken the global constraint, the lifted problem is exact and its sparse moment–SOS hierarchy converges to the global optimum. Tested on nonconvex quadratic programs, power networks with over a thousand buses, and quartic problems on the sphere up to 511 variables, the lifted relaxations are often exact where the original sparse formulation runs out of memory."
          ],
          ca: [
            "Els problemes grans d'optimització polinòmica sovint són esparsos: cada variable només interacciona amb uns pocs veïns, cosa que permet que les jerarquies esparses de moments–SOS mantinguin les matrius petites i tractables. Tot i això, una sola restricció global —com un pressupost, un balanç de potència o una normalització sobre una esfera— acobla totes les variables de cop i fa que la jerarquia esparsa torni a costar tant com la densa.",
            "Es pot restaurar l'esparsitat introduint variables noves que divideixin la restricció d'acoblament en sumes parcials curtes, però el cost final depèn críticament de com es trien aquestes peces. Modelant el problema amb un graf estrella senzill —el nucli espars més un vèrtex central per cada restricció d'acoblament— demostro cotes per dalt i per baix de l'amplada d'arbre mínima que pot assolir qualsevol aixecament així, i dono un algorisme, l'aixecament guiat per eliminació, que queda com a màxim a una unitat per restricció de la cota inferior.",
            "A diferència de les relaxacions lagrangianes que afebleixen la restricció global, el problema aixecat és exacte i la seva jerarquia esparsa de moments–SOS convergeix a l'òptim global. Provat en programes quadràtics no convexos, xarxes elèctriques de més de mil nodes i problemes quàrtics sobre l'esfera de fins a 511 variables, les relaxacions aixecades sovint són exactes allà on la formulació esparsa original es queda sense memòria."
          ]
        }
      },
      abstract: "Many large polynomial optimization problems are sparse except for a few coupling constraints, such as a normalization, a budget or a balance, that involve all the variables. A single such constraint makes the sparse moment-SOS hierarchy as expensive as the dense one. One can restore sparsity by splitting the constraints into short pieces with new variables, but how sparse the result is depends on how the pieces are chosen, and no existing method comes with a guarantee on this. Using a simple graph, the sparse part of the problem with one extra vertex for each coupling constraint, we bound the achievable sparsity from both sides. No choice of new variables gives a smaller treewidth than this graph, and our method, elimination-guided lifting, exceeds it by at most one per coupling constraint. The lifted problem is equivalent to the original one and its sparse hierarchy converges. On quadratic programs, power networks with over a thousand buses and quartic problems on the sphere, the lifted relaxations are often exact and reach bounds that neither the original formulation nor the Lagrangian relaxation can."
    },
    {
      id: "MSC",
      title: "The limits of magic-state cultivation",
      cover: "assets/img/papers/MSC.webp",
      authors: ["Llorenç Balada Gaggioli", "Jakub Mareček"],
      venue: { en: "arXiv preprint", ca: "Preprint a arXiv" },
      date: "2026-11-18",
      status: "preprint",
      firstAuthor: true,
      topics: ["qcomp"],
      links: { arxiv: "https://arxiv.org/abs/2611.24852", code: "https://github.com/llorebaga/Bounds_magic/tree/main/cultivation" },
      plain: {
        hook: { en: "When a magic state is checked with the very gates it is meant to provide, which mistakes slip through?", ca: "Quan un estat màgic es comprova amb les mateixes portes que ha de proporcionar, quins errors s'escapen?" },
        text: {
          en: [
            "Fault-tolerant quantum computers need magic states to run every possible algorithm, and making them is expensive. Magic-state cultivation is a newer, cheaper recipe: it prepares a T state inside an error-correcting code and keeps checking it with physical T gates. The usual theory of fault tolerance rests on Pauli algebra, which breaks down at exactly these non-Clifford gates, so there was no exact way to tell which faults in such a circuit are harmful.",
            "We build that theory. For any circuit that prepares a magic state with non-Clifford gates and postselection, a single stabilizer code placed on the non-Clifford gates decides which faults are harmful. This ties cultivation to distillation, gives a lower bound on how many T gates cultivation needs, and gives an exact test for any design.",
            "Cultivation has been designed with S gates standing in for T gates, because they are much easier to simulate. We show that this stand-in can only make a check look stronger than it is, and that the checks in use on colour and surface codes tolerate at most half as many faults as their code allows. The theory also gives checks that use only nearest-neighbour connections and keep the full distance, certified up to code distance nine."
          ],
          ca: [
            "Els ordinadors quàntics tolerants a errors necessiten estats màgics per poder executar qualsevol algorisme, i produir-los és car. El cultiu d'estats màgics és una recepta més nova i més barata: prepara un estat T dins d'un codi corrector d'errors i el va comprovant amb portes T físiques. La teoria habitual de la tolerància a errors es basa en l'àlgebra de Pauli, que deixa de funcionar justament en aquestes portes no Clifford, de manera que no hi havia cap manera exacta de saber quins errors d'un circuit així són perjudicials.",
            "Construïm aquesta teoria. Per a qualsevol circuit que prepari un estat màgic amb portes no Clifford i postselecció, un sol codi estabilitzador situat sobre les portes no Clifford decideix quins errors són perjudicials. Això lliga el cultiu amb la destil·lació, dona una cota inferior del nombre de portes T que necessita el cultiu i ofereix una prova exacta per a qualsevol disseny.",
            "El cultiu s'ha dissenyat fent servir portes S en lloc de portes T, perquè són molt més fàcils de simular. Demostrem que aquest substitut només pot fer que una comprovació sembli més forta del que és, i que les comprovacions que es fan servir en codis de color i de superfície toleren com a màxim la meitat dels errors que permet el seu codi. La teoria també dona comprovacions que només fan servir connexions entre veïns propers i mantenen tota la distància, certificades fins a distància de codi nou."
          ]
        }
      },
      abstract: "Fault tolerance is understood through Pauli algebra, which fails at non-Clifford gates. Circuits such as magic-state cultivation, which checks an encoded T state with physical T gates, have therefore lacked an exact theory of which faults are harmful. We develop such a theory and show that, for any circuit that prepares a magic state with non-Clifford gates and postselection, one stabilizer code on the non-Clifford gates decides which faults are harmful. This ties cultivation to distillation, bounds its T-count from below and gives an exact test. For a single check on an ideally encoded state, the fault distance reduces to Pauli algebra on the code. As a use case, we analyze the S gates that have stood in for T gates in the design of cultivation. We show that this proxy can only overstate the fault distance of such a check, and that the checks in use, on color and surface codes, tolerate at most half as many faults as their code allows. The theory also yields nearest-neighbor checks that keep the full distance, certified up to code distance nine."
    },
    {
      id: "LR2Q",
      title: "Low-rank geometry of two-qubit gates",
      cover: "assets/img/papers/LR2Q.webp",
      authors: ["Llorenç Balada Gaggioli"],
      venue: "APS Open Science 1, 000206",
      date: "2026-11-05",
      status: "published",
      firstAuthor: true,
      topics: ["qc", "qcomp"],
      links: { journal: "https://doi.org/10.1103/nrx9-9p92", code: "https://github.com/llorebaga/LR2qubit" },
      cite: { journal: "APS Open Science", volume: "1", number: "000206", doi: "10.1103/nrx9-9p92" },
      plain: {
        hook: { en: "How far is an entangling gate from the gates that cannot entangle at all?", ca: "A quina distància és una porta entrellaçadora de les portes que no poden entrellaçar gens?" },
        text: {
          en: [
            "Two-qubit gates are the operations that create entanglement in a quantum computer. Gates that act on each qubit separately, called local gates, can never entangle, so a natural question is how far a given gate is from that harmless set.",
            "I answer it with geometry. Every two-qubit gate has a fingerprint: its position inside a three-dimensional shape called the Weyl chamber. The distance to the local gates turns out to be a distance to a family of low-rank objects (determinantal varieties). This turns the Weyl chamber into a map where distances measure how non-local, and so how complex, a gate is.",
            "Two concrete results come out of it. Among the perfect entanglers, the gates that can turn two unentangled qubits into a maximally entangled pair, the square root of iSWAP is the closest to the local gates. And no perfect entangler can be imitated by a local gate with an average fidelity above 79.8%."
          ],
          ca: [
            "Les portes de dos qubits són les operacions que creen entrellaçament en un ordinador quàntic. Les portes que actuen sobre cada qubit per separat, anomenades portes locals, no poden entrellaçar mai, així que és natural preguntar-se a quina distància es troba una porta d'aquest conjunt inofensiu.",
            "Hi responc amb geometria. Cada porta de dos qubits té una empremta: la seva posició dins d'una figura tridimensional anomenada cambra de Weyl. La distància a les portes locals resulta ser una distància a una família d'objectes de rang baix (varietats determinantals). Així la cambra de Weyl es converteix en un mapa on les distàncies mesuren com de no local, i per tant com de complexa, és una porta.",
            "En surten dos resultats concrets. Entre els entrellaçadors perfectes, les portes que poden convertir dos qubits no entrellaçats en una parella entrellaçada al màxim, l'arrel quadrada de la porta iSWAP és la més propera a les portes locals. I cap entrellaçador perfecte no es pot imitar amb una porta local amb una fidelitat mitjana superior al 79,8%."
          ]
        }
      },
      abstract: "We present a framework based on the determinantal geometry of two-qubit gates. Combining the Weyl chamber representation with operator Schmidt theory, we interpret gate synthesis as a distance problem to determinantal varieties. This gives an operational geometry to the Weyl chamber, quantifying nonlocal complexity. We show that the square root iSWAP gate is the closest perfect entangler to the variety of local operations, and that no perfect entangler can be approximated by a local gate with average gate fidelity above 79.8%. The three different determinantal costs form a synthesis-adapted coordinate system that encodes nonlocal complexity and generally reconstructs the Weyl chamber."
    },
    {
      id: "MSD",
      title: "The limits of magic-state distillation",
      cover: "assets/img/papers/MSD.webp",
      authors: ["Llorenç Balada Gaggioli", "Jakub Mareček"],
      venue: { en: "arXiv preprint", ca: "Preprint a arXiv" },
      date: "2026-10-22",
      status: "preprint",
      firstAuthor: true,
      topics: ["qcomp"],
      links: { arxiv: "https://arxiv.org/abs/2610.31115", code: "https://github.com/llorebaga/Bounds_magic/tree/main/distillation" },
      plain: {
        hook: { en: "What is the fewest noisy ingredients a magic-state factory can get away with?", ca: "Quin és el mínim d'ingredients sorollosos amb què pot funcionar una fàbrica d'estats màgics?" },
        text: {
          en: [
            "Fault-tolerant quantum computers need special resource states, called magic states, to run every possible algorithm. They are made in factories that take many noisy copies and distil a few cleaner ones, and these factories are one of the biggest costs of the whole machine.",
            "We show that, when the goal is to tolerate faulty inputs, any factory built from stabilizer operations, however adaptive, postselected or multistage, does no better than a projection onto a single error-correcting code. That turns an endless space of designs into a finite list of codes that can be searched.",
            "Searching all of them gives exact answers. Making the error of one T state shrink quadratically needs exactly nine noisy inputs, the well-known eight-input CCZ factory is already optimal, and suppressing errors to order d needs at least 2d inputs for one T state."
          ],
          ca: [
            "Els ordinadors quàntics tolerants a errors necessiten uns estats de recurs especials, els estats màgics, per poder executar qualsevol algorisme. Es produeixen en fàbriques que prenen moltes còpies sorolloses i en destil·len unes poques de més netes, i aquestes fàbriques són un dels costos més grans de tota la màquina.",
            "Demostrem que, quan l'objectiu és tolerar entrades defectuoses, qualsevol fàbrica construïda amb operacions estabilitzadores, per adaptativa, postseleccionada o de moltes etapes que sigui, no ho fa millor que una projecció sobre un sol codi corrector d'errors. Això converteix un espai de dissenys infinit en una llista finita de codis que es pot explorar.",
            "Explorant-los tots obtenim respostes exactes. Perquè l'error d'un estat T es redueixi de manera quadràtica calen exactament nou entrades sorolloses, la coneguda fàbrica CCZ de vuit entrades ja és òptima, i reduir els errors fins a l'ordre d requereix com a mínim 2d entrades per a un estat T."
          ]
        }
      },
      abstract: "Magic-state factories are a major cost of fault-tolerant quantum computing, yet how few noisy inputs they need is known only for restricted protocols. We show that, for tolerating input faults, any stabilizer protocol, however adaptive, postselected or multistage, is no better than a projection onto one stabilizer code, and that for rational targets a fault pattern is harmful exactly when its complement is. Searches over all codes show that quadratic distillation of one T state needs exactly nine inputs and that the eight-input CCZ factory is optimal. At order d, one T state needs n ≥ 2d."
    },
    {
      id: "RCS",
      title: "Time-optimal robust quantum control for partially known errors",
      cover: "assets/img/papers/RCS.webp",
      authors: ["Llorenç Balada Gaggioli"],
      venue: { en: "arXiv preprint", ca: "Preprint a arXiv" },
      date: "2026-10-15",
      status: "preprint",
      firstAuthor: true,
      topics: ["qc"],
      links: { arxiv: "https://arxiv.org/abs/2610.21596", code: "https://github.com/llorebaga/RobustSubspace" },
      plain: {
        hook: { en: "If you know what kind of error you face, how fast can you cancel it?", ca: "Si saps de quin tipus és l'error, com de ràpid el pots cancel·lar?" },
        text: {
          en: [
            "Quantum devices suffer small, constant errors whose exact size is unknown, and robust control designs operations that work regardless. Usually one assumes either that the form of the error is known, or that nothing is known at all. Reality often sits in between: you may know that the error only shifts energy levels, or that it acts on each part of the system separately.",
            "I ask how quickly a control can cancel, to first order, every error in such a class. A constant control can do it exactly when all the errors in the class have zero diagonal in some common basis, and then an evenly spaced ladder of energy levels does the job after one period. A speed limit that holds for any time-dependent control with limited drive power shows that this simple solution is the fastest possible in several natural cases, such as unknown level shifts or unknown local errors on two subsystems.",
            "When nothing is known about the error, the control has to change in time, and knowing the error class shortens the minimum time by a factor √(d²+1). So partial knowledge of the error changes both how long an optimal robust control takes and what it looks like."
          ],
          ca: [
            "Els dispositius quàntics pateixen errors petits i constants de mida desconeguda, i el control robust dissenya operacions que funcionin igualment. Normalment se suposa o bé que es coneix la forma de l'error, o bé que no se'n sap res. Sovint la realitat és entremig: pots saber que l'error només desplaça els nivells d'energia, o que actua sobre cada part del sistema per separat.",
            "Em pregunto com de ràpid un control pot cancel·lar, a primer ordre, tots els errors d'una d'aquestes classes. Un control constant ho aconsegueix exactament quan tots els errors de la classe tenen la diagonal nul·la en una base comuna, i aleshores una escala de nivells d'energia igualment espaiats ho fa en un sol període. Un límit de velocitat vàlid per a qualsevol control que variï en el temps amb potència limitada mostra que aquesta solució senzilla és la més ràpida possible en diversos casos naturals, com ara desplaçaments de nivells desconeguts o errors locals desconeguts en dos subsistemes.",
            "Quan no se sap res de l'error, el control ha de variar en el temps, i conèixer la classe de l'error escurça el temps mínim en un factor √(d²+1). Per tant, saber una part de l'error canvia tant la durada del control robust òptim com la seva forma."
          ]
        }
      },
      abstract: "Robust quantum control usually assumes one of two extremes: the error is of a known form and only its strength is unknown, or nothing at all is known about it. In practice one often sits in between. The size of a static error is unknown, but its class is known, for example, it only shifts energy levels, or it acts on each subsystem separately. We ask how fast a control can cancel, to first order, every error in such a class. A time-independent Hamiltonian can do this if and only if all errors in the class have zero diagonal in a common basis. In that case an equally spaced energy ladder in this basis does it after one period. A lower bound that holds for any time-dependent control with bounded drive power shows that this simple constant control is optimal for several natural classes, including unknown level shifts and unknown local errors on two subsystems. Completely unknown errors need a time-dependent control, and there, knowing the error class shortens the minimum time by a factor √(d²+1). So partial knowledge of the error changes not only how long an optimal robust control takes, but also its form."
    },
    {
      id: "RCQC",
      title: "Reachability and optimal-time certificates for quantum control",
      cover: "assets/img/papers/RCQC.webp",
      authors: ["Younes Naceur", "Llorenç Balada Gaggioli"],
      venue: { en: "Accepted in npj Quantum Information", ca: "Acceptat a npj Quantum Information" },
      date: "2026-06-24",
      status: "accepted",
      firstAuthor: false,
      topics: ["qc", "po"],
      links: { arxiv: "https://arxiv.org/abs/2606.24645" },
      cite: { journal: "npj Quantum Information", note: "Accepted" },
      plain: {
        hook: { en: "Proofs of what a quantum controller can and cannot do in a given time.", ca: "Proves del que un control quàntic pot i no pot fer en un temps donat." },
        text: {
          en: [
            "Every quantum operation has to finish in a finite time with limited control power. Can the target be reached in that time at all, and what is the shortest time that could ever work? Usually nobody knows: optimizers find good pulses but cannot tell whether better ones exist.",
            "We build certificates from moment relaxations, a tool from polynomial optimization, adapted here to differential equations. For a given time and given control limits, they give guaranteed upper bounds on the best fidelity that can be reached and lower bounds on the time needed to reach it, so any pulse can be compared with the true limit.",
            "We use it to prepare entangled states of two and three qubits, to make one-qubit gates with different control setups, and to move an excitation along a chain of n qubits. The result is a kind of quantum speed limit that takes the actual hardware into account."
          ],
          ca: [
            "Tota operació quàntica s'ha d'acabar en un temps finit i amb una potència de control limitada. Es pot arribar a l'objectiu en aquest temps? Quin és el temps més curt que podria funcionar? Normalment ningú no ho sap: els optimitzadors troben bons polsos, però no poden dir si n'hi ha de millors.",
            "Construïm certificats a partir de relaxacions de moments, una eina de l'optimització polinòmica, adaptada aquí a equacions diferencials. Per a un temps i uns límits de control donats, donen cotes superiors garantides per a la millor fidelitat que es pot assolir i cotes inferiors per al temps necessari per assolir-la, de manera que qualsevol pols es pot comparar amb el límit real.",
            "Ho fem servir per preparar estats entrellaçats de dos i tres qubits, per fer portes d'un qubit amb diferents configuracions de control i per moure una excitació al llarg d'una cadena de n qubits. El resultat és una mena de límit de velocitat quàntic que té en compte el maquinari real."
          ]
        }
      },
      abstract: "Finite-time control is central to quantum technologies, yet rigorous limits on reachable targets and optimal control times remain largely unknown. We develop a framework for finite-time reachability and optimal-time certificates in constrained quantum control based on moment relaxations with implicitly time-dependent differential constraints. For fixed control horizons and control constraints, the method yields rigorous upper bounds on achievable terminal fidelities, lower bounds on the optimal control times required to reach them, and certificate gaps for benchmarking explicit control pulses. We demonstrate the versatility of our framework in three use cases: entangled-state preparation in two and three qubits, one-qubit gate synthesis across different control geometries, and excitation transfer in an n-qubit chain. Our work establishes differential moment hierarchies as a practical tool for certifying reachability limits and optimal control times in quantum control, providing hardware-aware quantum speed limits while highlighting structure exploitation as a key ingredient for scalable certification."
    },
    {
      id: "ComPOP",
      title: "Composition and tensor train structure in polynomial optimization",
      cover: "assets/img/papers/ComPOP.webp",
      authors: ["Llorenç Balada Gaggioli", "Didier Henrion", "Milan Korda"],
      venue: { en: "arXiv preprint", ca: "Preprint a arXiv" },
      date: "2026-04-19",
      status: "preprint",
      firstAuthor: true,
      topics: ["po"],
      links: { arxiv: "https://arxiv.org/abs/2604.17563", code: "https://github.com/llorebaga/SLPOP" },
      plain: {
        hook: { en: "Optimizing functions that are computed step by step, like a chain.", ca: "Optimitzar funcions que es calculen pas a pas, com una cadena." },
        text: {
          en: [
            "Many functions are computed as a chain of simple steps: a dynamical system moving forward in time, a Markov chain, or a neural network layer after layer. Each step passes on a small set of intermediate values, or states, much smaller than the whole problem.",
            "We design two moment–SOS hierarchies that exploit this chain structure: one through the sparsity pattern of the problem, the other by encoding the structure directly at the level of measures. Both give certified bounds, not just good guesses.",
            "In practice they handle problems with hundreds or even a thousand variables, and we apply them to Markov chain optimization, quantum optimal control and neural networks."
          ],
          ca: [
            "Moltes funcions es calculen com una cadena de passos senzills: un sistema dinàmic que avança en el temps, una cadena de Markov o una xarxa neuronal capa rere capa. Cada pas transmet un petit conjunt de valors intermedis, o estats, molt més petit que el problema sencer.",
            "Dissenyem dues jerarquies de moments–SOS que aprofiten aquesta estructura de cadena: una a través del patró d'esparsitat del problema i l'altra codificant l'estructura directament a nivell de les mesures. Totes dues donen cotes certificades, no només bones aproximacions.",
            "A la pràctica resolen problemes amb centenars o fins i tot mil variables, i les apliquem a l'optimització de cadenes de Markov, al control òptim quàntic i a xarxes neuronals."
          ]
        }
      },
      abstract: "We study polynomial optimization problems whose objective has a composition or tensor train structure. These polynomials can be evaluated as a sequence of maps, giving rise to intermediate variables (“states”) of dimension lower than the ambient dimension. Structures like these arise naturally in dynamical systems, Markov chains, and neural networks. We develop two moment-SOS (sums of squares) hierarchies that exploit this composition structure in different ways. The first one, termed state-lifting chordal, is based on the correlative sparsity graph of the problem. The second one, termed state-lifting push-forward, encodes the structure at the level of the measures directly. Numerical experiments demonstrate that the proposed methods can compute certified bounds for problems with hundreds or even a thousand variables. To illustrate the versatility of the hierarchies we apply them to Markov chain optimization, quantum optimal control, and neural networks."
    },
    {
      id: "RSE",
      title: "Geometric quantum control and the random Schrödinger equation",
      cover: "assets/img/papers/RSE.webp",
      authors: ["Rufus Lawrence", "Aleš Wodecki", "Johannes Aspman", "Llorenç Balada Gaggioli", "Jakub Mareček"],
      venue: "Physical Review Research 8, 013150",
      date: "2026-02-10",
      status: "published",
      firstAuthor: false,
      topics: ["qc"],
      links: { journal: "https://journals.aps.org/prresearch/abstract/10.1103/y8nw-n1wb", code: "https://github.com/llorebaga/RandomSE" },
      cite: { journal: "Physical Review Research", volume: "8", number: "013150", doi: "10.1103/y8nw-n1wb" },
      plain: {
        hook: { en: "Modelling noise as randomness inside the equation itself, and steering around it with geometry.", ca: "Modelar el soroll com a atzar dins de la mateixa equació, i esquivar-lo amb geometria." },
        text: {
          en: [
            "Real quantum systems are noisy. We model this by adding a random Hermitian matrix to the Schrödinger equation, which gives the random Schrödinger equation.",
            "From the size of the noise we derive bounds on how far off the final gate can be, and we show that for some kinds of noise these bounds are tight.",
            "In some situations, making the error as small as possible is the same as finding the shortest path, a geodesic, in the space of gates, measured with a geometry that encodes how the control pulse couples to the noise. This extends the geometric view of gate complexity started by Nielsen and co-workers."
          ],
          ca: [
            "Els sistemes quàntics reals són sorollosos. Ho modelem afegint una matriu hermítica aleatòria a l'equació de Schrödinger, cosa que dona l'equació de Schrödinger aleatòria.",
            "A partir de la mida del soroll obtenim cotes de com d'allunyada pot quedar la porta final, i mostrem que per a alguns tipus de soroll aquestes cotes són ajustades.",
            "En algunes situacions, fer l'error tan petit com sigui possible equival a trobar el camí més curt, una geodèsica, en l'espai de les portes, mesurat amb una geometria que codifica com s'acobla el pols de control amb el soroll. Això amplia la visió geomètrica de la complexitat de les portes que van iniciar Nielsen i col·laboradors."
          ]
        }
      },
      abstract: "We introduce the random Schrödinger equation, with a noise term given by a random Hermitian matrix as a means to model noisy quantum systems. We derive bounds on the error of the synthesised unitary in terms of bounds on the norm of the noise, and show that for certain noise processes these bounds are tight. We then show that in certain situations, minimising the error is equivalent to finding a geodesic on SU(n) with respect to a Riemannian metric encoding the coupling between the control pulse and the noise process. Our work thus extends the series of seminal papers by Nielsen et al. on the geometry of quantum gate complexity."
    },
    {
      id: "TEMPO",
      title: "Time evolution of controlled many-body quantum systems with matrix product operators",
      cover: "assets/img/papers/TEMPO.webp",
      authors: ["Llorenç Balada Gaggioli", "Jakub Mareček"],
      venue: "Physical Review A 112, 062612",
      date: "2025-12-09",
      status: "published",
      firstAuthor: true,
      topics: ["qc"],
      links: { journal: "https://journals.aps.org/pra/abstract/10.1103/9mfk-gg3x", code: "https://github.com/llorebaga/QCMPO" },
      cite: { journal: "Physical Review A", volume: "112", number: "062612", doi: "10.1103/9mfk-gg3x" },
      plain: {
        hook: { en: "Simulating controlled quantum systems that are too big to write down directly.", ca: "Simular sistemes quàntics controlats massa grans per escriure'ls directament." },
        text: {
          en: [
            "To control a quantum system you have to simulate how it evolves under your pulses. With many interacting particles the exact description grows exponentially and soon becomes impossible to store.",
            "We write the system as a matrix product operator, a chain of small tensors, and instead of chopping time into tiny steps we describe the evolution with the Magnus expansion and Chebyshev polynomials.",
            "The method scales to many-body systems, and we use it to optimize a gate-synthesis problem that would be impractical with ordinary dense matrices."
          ],
          ca: [
            "Per controlar un sistema quàntic cal simular com evoluciona sota els polsos. Amb moltes partícules que interaccionen, la descripció exacta creix exponencialment i aviat és impossible d'emmagatzemar.",
            "Escrivim el sistema com un operador de producte de matrius (MPO), una cadena de tensors petits, i en lloc de trossejar el temps en passos minúsculs descrivim l'evolució amb l'expansió de Magnus i polinomis de Txebixov.",
            "El mètode escala a sistemes de molts cossos, i el fem servir per optimitzar un problema de síntesi de portes que seria poc pràctic amb matrius denses ordinàries."
          ]
        }
      },
      abstract: "We present a method for describing the time evolution of many-body controlled quantum systems using matrix product operators (MPOs). Existing techniques for solving the time-dependent Schrödinger equation (TDSE) with an MPO Hamiltonian often rely on time discretization. In contrast, our approach uses the Magnus expansion and Chebyshev polynomials to model the time evolution, and the MPO representation to efficiently encode the system's dynamics. This results in a scalable method that can be used efficiently for many-body controlled quantum systems. We apply this technique to quantum optimal control, specifically for a gate synthesis problem, demonstrating that it can be used for large-scale optimization problems that are otherwise impractical to formulate in a dense matrix representation."
    },
    {
      id: "LRPOP",
      title: "Global optimization of low-rank polynomials",
      cover: "assets/img/papers/LRPOP.webp",
      authors: ["Llorenç Balada Gaggioli", "Didier Henrion", "Milan Korda"],
      venue: { en: "Accepted in SIAM Journal on Optimization", ca: "Acceptat a SIAM Journal on Optimization" },
      date: "2025-12-09",
      status: "accepted",
      firstAuthor: true,
      topics: ["po"],
      links: { arxiv: "https://arxiv.org/abs/2512.08394", code: "https://github.com/llorebaga/LRPOP" },
      cite: { journal: "SIAM Journal on Optimization", note: "Accepted" },
      plain: {
        hook: { en: "When a polynomial hides a simple structure, its global minimum can be found at huge scale.", ca: "Quan un polinomi amaga una estructura senzilla, se'n pot trobar el mínim global a gran escala." },
        text: {
          en: [
            "Polynomial optimization can certify the true global minimum of a polynomial, but the standard methods grow quickly with the number of variables.",
            "Many polynomials are simple underneath: they are sums of a few products of one-variable pieces, which is what a low canonical polyadic rank means. LRPOP is a hierarchy of semidefinite relaxations whose size is set by this rank instead of the number of variables.",
            "It solves problems with thousands of variables and total degree in the thousands, far beyond existing sparse methods. Working in the Bernstein basis keeps the numerics stable, and the bounds converge from below to the global minimum."
          ],
          ca: [
            "L'optimització polinòmica pot certificar el veritable mínim global d'un polinomi, però els mètodes habituals creixen ràpidament amb el nombre de variables.",
            "Molts polinomis són senzills en el fons: són sumes de pocs productes de peces d'una sola variable, que és el que vol dir tenir un rang canònic poliàdic baix. LRPOP és una jerarquia de relaxacions semidefinides la mida de la qual la fixa aquest rang i no pas el nombre de variables.",
            "Resol problemes amb milers de variables i grau total de milers, molt més enllà dels mètodes esparsos existents. Treballar en la base de Bernstein manté estables els càlculs, i les cotes convergeixen per sota cap al mínim global."
          ]
        }
      },
      abstract: "This work considers polynomial optimization problems where the objective admits a low-rank canonical polyadic tensor decomposition. We introduce LRPOP (low-rank polynomial optimization), a new hierarchy of semidefinite programming relaxations for which the size of the semidefinite blocks is determined by the canonical polyadic rank rather than the number of variables. As a result, LRPOP can solve low-rank polynomial optimization problems that are far beyond the reach of existing sparse hierarchies. In particular, we solve problems with up to thousands of variables with total degree in the thousands. Numerical conditioning for problems of this size is improved by using the Bernstein basis. The LRPOP hierarchy converges from below to the global minimum of the polynomial under standard assumptions."
    },
    {
      id: "QCPOP",
      title: "Globally optimal control of quantum dynamics",
      cover: "assets/img/papers/QCPOP.webp",
      authors: ["Denys I. Bondar", "Llorenç Balada Gaggioli", "Georgios Korpas", "Jakub Mareček", "Jiri Vala", "Kurt Jacobs"],
      venue: "Physical Review Research 7, 043202",
      date: "2025-11-21",
      status: "published",
      firstAuthor: false,
      topics: ["qc", "po"],
      links: { journal: "https://journals.aps.org/prresearch/abstract/10.1103/g4fb-xm13" },
      cite: { journal: "Physical Review Research", volume: "7", number: "043202", doi: "10.1103/g4fb-xm13" },
      plain: {
        hook: { en: "Finding the best control pulse in one run, instead of thousands of tries.", ca: "Trobar el millor pols de control en una sola execució, en lloc de milers d'intents." },
        text: {
          en: [
            "Designing quantum control pulses often means searching a landscape full of local optima. Standard optimizers have to be restarted many times, each run needs many simulations, and even then they cannot be sure they found the best.",
            "QCPOP recasts the control problem as a polynomial optimization problem and uses global methods that find the globally optimal solution directly.",
            "On a problem where gradient methods need thousands of runs to reach a similar fidelity, QCPOP finds the optimum in a single run, with speed-ups that can be a thousandfold or more. Casting quantum control as polynomial optimization also settles an open question about whether exact solutions to quantum control problems can be computed."
          ],
          ca: [
            "Dissenyar polsos de control quàntic sovint vol dir explorar un paisatge ple d'òptims locals. Els optimitzadors habituals s'han de reiniciar moltes vegades, cada execució requereix moltes simulacions, i ni així poden estar segurs d'haver trobat el millor.",
            "QCPOP reformula el problema de control com un problema d'optimització polinòmica i fa servir mètodes globals que en troben directament la solució òptima global.",
            "En un problema on els mètodes de gradient necessiten milers d'execucions per arribar a una fidelitat semblant, QCPOP troba l'òptim en una sola execució, amb acceleracions que poden ser de mil vegades o més. Formular el control quàntic com a optimització polinòmica també resol una qüestió oberta sobre si les solucions exactes dels problemes de control quàntic es poden calcular."
          ]
        }
      },
      abstract: "Optimization of constrained quantum control problems powers quantum technologies. This task becomes very difficult when these control problems are nonconvex and plagued with dense local extrema. For such problems, current optimization methods must be repeated many times to find good solutions, each time requiring many simulations of the system. Here, we present quantum control via polynomial optimization (QCPOP), a method that eliminates this problem by directly finding globally optimal solutions. The resulting increase in speed, which can be a thousandfold or more, makes it possible to solve problems that were previously intractable. This remarkable advance is due to global optimization methods recently developed for polynomial functions. We demonstrate the power of this method by showing that it obtains an optimal solution in a single run for a problem in which local extrema are so dense that gradient methods require thousands of runs to reach a similar fidelity. Since QCPOP is able to find the global optimum for quantum control, we expect that it will not only enhance the utility of quantum control by making it much easier to find the necessary protocols, but also provide a key tool for understanding the precise limits of quantum technologies. Finally, we note that the ability to cast quantum control as polynomial optimization resolves an open question regarding the computability of exact solutions to quantum control problems."
    },
    {
      id: "UGS",
      title: "Unitary gate synthesis via polynomial optimization",
      cover: "assets/img/papers/UGS.webp",
      authors: ["Llorenç Balada Gaggioli", "Denys I. Bondar", "Jiri Vala", "Roman Ovsiannikov", "Jakub Mareček"],
      venue: { en: "arXiv preprint", ca: "Preprint a arXiv" },
      date: "2025-08-02",
      status: "preprint",
      firstAuthor: true,
      topics: ["qc", "po"],
      links: { arxiv: "https://arxiv.org/abs/2508.01356", code: "https://github.com/llorebaga/UGS" },
      plain: {
        hook: { en: "Designing quantum gates with a guarantee that the solution is the best one.", ca: "Dissenyar portes quàntiques amb la garantia que la solució és la millor." },
        text: {
          en: [
            "Quantum computers need fast and accurate gates, and designing them is a quantum optimal control problem.",
            "We describe the evolution with the Magnus expansion and set up a polynomial optimization problem whose global solution can be found without approximating the exponential. Optimizing over the Hermitian matrices that generate the gates, instead of over the gates themselves, keeps the polynomial small.",
            "The method comes with a certificate that the solution is globally optimal, works in a single shot and is generally faster than local methods. Compared with the widely used CRAB and GRAPE methods, it keeps the accuracy of QCPOP while being more efficient."
          ],
          ca: [
            "Els ordinadors quàntics necessiten portes ràpides i precises, i dissenyar-les és un problema de control òptim quàntic.",
            "Descrivim l'evolució amb l'expansió de Magnus i plantegem un problema d'optimització polinòmica la solució global del qual es pot trobar sense aproximar l'exponencial. Optimitzar sobre les matrius hermítiques que generen les portes, en lloc de sobre les portes mateixes, manté petit el polinomi.",
            "El mètode dona un certificat que la solució és òptima globalment, funciona en una sola execució i en general és més ràpid que els mètodes locals. Comparat amb CRAB i GRAPE, dos mètodes molt utilitzats, manté la precisió de QCPOP i és més eficient."
          ]
        }
      },
      abstract: "Quantum optimal control plays a crucial role in the development of quantum technologies, particularly in the design and implementation of fast and accurate gates for quantum computing. Here, we present a method to synthesize gates using the Magnus expansion. In particular, we formulate a polynomial optimization problem that allows us to find the global solution without resorting to approximations of the exponential. The global method we use provides a certificate of globality and lets us do single-shot optimization, which implies it is generally faster than local methods. By optimizing over Hermitian matrices generating the unitaries, instead of the unitaries themselves, we can reduce the size of the polynomial to optimize, leading to faster convergence and better scalability, compared to the QCPOP method. Numerical experiments comparing our results with CRAB and GRAPE show that we maintain high accuracy of QCPOP, while improving computational efficiency."
    },
    {
      id: "LIP",
      title: "Maximization of linear independence of basis function products",
      cover: "assets/img/papers/LIP.webp",
      authors: ["Georgii N. Sizov", "Vincent Lazeran", "Llorenç Balada Gaggioli", "Viktor N. Staroverov"],
      venue: "The Journal of Chemical Physics 160, 234106",
      date: "2024-06-18",
      status: "published",
      firstAuthor: false,
      topics: [],
      links: { journal: "https://doi.org/10.1063/5.0210971" },
      cite: { journal: "The Journal of Chemical Physics", volume: "160", number: "234106", doi: "10.1063/5.0210971" },
      plain: {
        hook: { en: "Choosing building blocks for quantum chemistry whose products stay independent.", ca: "Triar peces per a la química quàntica els productes de les quals es mantinguin independents." },
        text: {
          en: [
            "Quantum chemistry calculations describe electrons with sets of basis functions. Sets whose products of pairs of functions are linearly independent, called LIP basis sets, have remarkable applications, but they are rare.",
            "We show how to transform a given set of functions so that their products are as independent as possible, by maximizing the determinant of the right Gram matrix.",
            "This makes LIP basis sets more useful, explains why canonical molecular orbitals form LIPs more readily than atomic orbitals, and shows that several orthogonalization techniques are special cases of one nonlinear optimization problem."
          ],
          ca: [
            "Els càlculs de química quàntica descriuen els electrons amb conjunts de funcions de base. Els conjunts on els productes de parelles de funcions són linealment independents, anomenats bases LIP, tenen aplicacions notables, però són escassos.",
            "Mostrem com transformar un conjunt de funcions perquè els seus productes siguin tan independents com sigui possible, maximitzant el determinant de la matriu de Gram adequada.",
            "Això fa més útils les bases LIP, aclareix per què els orbitals moleculars canònics formen LIP més fàcilment que els orbitals atòmics, i mostra que diverses tècniques d'ortogonalització són casos particulars d'un mateix problema d'optimització no lineal."
          ]
        }
      },
      abstract: "Basis sets consisting of functions that form linearly independent products (LIPs) have remarkable applications in quantum chemistry but are scarce because of mathematical limitations. We show how to linearly transform a given set of basis functions to maximize the linear independence of their products by maximizing the determinant of the appropriate Gram matrix. The proposed method enhances the utility of the LIP basis set technology and clarifies why canonical molecular orbitals form LIPs more readily than atomic orbitals. The same approach can also be used to orthogonalize basis functions themselves, which means that various orthogonalization techniques may be viewed as special cases of a certain nonlinear optimization problem."
    }
  ],

  // Projects featured after "Research, explained". stat: optional live number read from the project's page.
  projects: [
    {
      id: "qoc",
      name: "QOC",
      url: "https://llorebaga.github.io/QOC/",
      logo: "assets/img/qoc-logo.svg",
      title: { en: "Quantum optimal control, mapped", ca: "el control òptim quàntic, cartografiat" },
      kicker: { en: "Project", ca: "Projecte" },
      blurb: {
        en: "QOC is my living guide to the whole field of quantum optimal control: its methods, its limits, its people and its open questions, with new arXiv papers tracked every day.",
        ca: "QOC és la meva guia viva de tot el camp del control òptim quàntic: els seus mètodes, els seus límits, la seva gent i les seves preguntes obertes, amb el seguiment diari dels nous articles d'arXiv."
      },
      cta: { en: "Visit QOC", ca: "Visita QOC" },
      stat: {
        pattern: "([\\d,.]+)\\s*quantum control papers on arXiv",
        label: { en: "quantum control papers tracked since 2000", ca: "articles de control quàntic seguits des del 2000" }
      },
      links: [
        { href: "https://llorebaga.github.io/QOC/map/", label: { en: "Field map", ca: "Mapa del camp" } },
        { href: "https://llorebaga.github.io/QOC/papers/", label: { en: "Latest papers", ca: "Articles recents" } },
        { href: "https://llorebaga.github.io/QOC/groups/", label: { en: "Research groups", ca: "Grups de recerca" } },
        { href: "https://llorebaga.github.io/QOC/open-problems/", label: { en: "Open problems", ca: "Problemes oberts" } }
      ]
    }
  ],

  // "Research, explained": plain-language text next to each interactive visualization.
  explainers: {
    qc: {
      tab: { en: "Steering qubits", ca: "Guiar qubits" },
      title: { en: "Steering a qubit, and its speed limit", ca: "Guiar un qubit, i el seu límit de velocitat" },
      body: {
        en: [
          "A qubit, the building block of a quantum computer, can be pictured as an arrow pointing somewhere on a sphere. North means 0, south means 1, and every direction in between is a quantum superposition of the two.",
          "We move the arrow with carefully shaped pulses of microwaves or laser light: the stronger the pulse, the faster the arrow turns. Quantum control designs those pulses so the qubit ends up exactly where we want.",
          "Pulses cannot be made arbitrarily strong, so there is a speed limit: below a certain time, no pulse at all can flip the qubit. Finding limits like this one, and pulses that really reach them, is what my research is about, for systems far bigger than one qubit."
        ],
        ca: [
          "Un qubit, la peça bàsica d'un ordinador quàntic, es pot imaginar com una fletxa que apunta cap a algun lloc d'una esfera. El nord vol dir 0, el sud vol dir 1, i qualsevol direcció entremig és una superposició quàntica de tots dos.",
          "Movem la fletxa amb polsos de microones o de llum làser dissenyats amb molta cura: com més intens és el pols, més de pressa gira la fletxa. El control quàntic dissenya aquests polsos perquè el qubit acabi exactament on volem.",
          "Els polsos no poden ser tan intensos com vulguem, així que hi ha un límit de velocitat: per sota d'un cert temps, cap pols no pot capgirar el qubit. Trobar límits com aquest, i polsos que hi arribin de debò, és el que fa la meva recerca, per a sistemes molt més grans que un sol qubit."
        ]
      },
      tryIt: {
        en: "Drag the bars to shape the pulse and steer the arrow from north (0) to the target at the south pole (1), or press Optimize. Then shrink the time allowed and see what happens below the speed limit. Drag the sphere to rotate it.",
        ca: "Arrossega les barres per donar forma al pols i porta la fletxa del nord (0) fins a l'objectiu, al pol sud (1), o prem Optimitza. Després redueix el temps disponible i mira què passa per sota del límit de velocitat. Arrossega l'esfera per girar-la."
      },
      papers: ["QCPOP", "UGS", "RCQC", "RCS", "RSE", "TEMPO"]
    },
    po: {
      tab: { en: "Finding the true best", ca: "Trobar el millor de veritat" },
      title: { en: "Finding the true best", ca: "Trobar el millor de veritat" },
      body: {
        en: [
          "Designing the best pulse is an optimization problem: among countless options, find the one that works best. Picture every option as a point in a landscape, where lower is better.",
          "Most methods behave like a ball rolling downhill. They quickly find a valley, but not necessarily the deepest one. Polynomial optimization works differently: it raises a mathematical floor from below that can never cross the landscape. Where the floor stops is a proof that nothing lies lower, a certified global optimum.",
          "In my research the landscape is how well a quantum operation can work, and the floor is a proof of the best it can ever do. That turns “this pulse is good” into “no pulse is better”."
        ],
        ca: [
          "Dissenyar el millor pols és un problema d'optimització: entre infinitat d'opcions, cal trobar la que funciona millor. Imagina cada opció com un punt d'un paisatge, on més avall vol dir millor.",
          "La majoria de mètodes es comporten com una bola que rodola pendent avall: troben ràpidament una vall, però no necessàriament la més profunda. L'optimització polinòmica funciona d'una altra manera: aixeca des de sota un terra matemàtic que mai no pot travessar el paisatge. On s'atura el terra hi ha la prova que no hi ha res més avall: un òptim global certificat.",
          "A la meva recerca, el paisatge és com de bé pot funcionar una operació quàntica, i el terra és la prova del millor que mai podrà fer. Així «aquest pols és bo» es converteix en «cap pols no és millor»."
        ]
      },
      tryIt: {
        en: "Click anywhere on the landscape to drop a ball, then press Certify to raise the floor. Try a new landscape to see it again.",
        ca: "Fes clic a qualsevol punt del paisatge per deixar caure una bola i després prem Certifica per aixecar el terra. Prova un paisatge nou per tornar-ho a veure."
      },
      papers: ["QCPOP", "UGS", "RCQC", "LRPOP", "ComPOP", "RSPOP"]
    },
    qcomp: {
      tab: { en: "Making magic", ca: "Fabricar màgia" },
      title: { en: "A factory for magic states", ca: "Una fàbrica d'estats màgics" },
      body: {
        en: [
          "Most operations in a quantum computer can be protected from errors in a simple way, but those operations alone cannot run every algorithm. The missing ingredient is the magic state, and it cannot be protected the same way, so it comes out noisy.",
          "The fix is a factory. It takes many noisy magic states, checks them against each other and keeps a batch only if every check passes. The classic factory turns 15 noisy states into 1 much cleaner one: each check looks at 8 of the inputs and raises an alarm when an odd number of them are faulty.",
          "The factory is fooled only when the faults line up so that every check stays quiet. That needs at least three faults in just the right places, which is why the output error falls like the cube of the input error. In my papers I work out the limits of such factories: how few noisy inputs they can get away with, and which faults their checks can really catch."
        ],
        ca: [
          "La majoria d'operacions d'un ordinador quàntic es poden protegir dels errors d'una manera senzilla, però amb aquestes operacions soles no es pot executar qualsevol algorisme. L'ingredient que falta és l'estat màgic, que no es pot protegir de la mateixa manera i, per tant, surt sorollós.",
          "La solució és una fàbrica. Pren molts estats màgics sorollosos, els comprova els uns amb els altres i només es queda un lot si passa totes les comprovacions. La fàbrica clàssica converteix 15 estats sorollosos en 1 de molt més net: cada comprovació mira 8 de les entrades i fa saltar l'alarma quan un nombre senar d'elles són defectuoses.",
          "La fàbrica només s'enganya quan els errors s'alineen de manera que totes les comprovacions callen. Això requereix com a mínim tres errors just als llocs adequats, i per això l'error de sortida cau com el cub de l'error d'entrada. Als meus articles estudio els límits d'aquestes fàbriques: amb quantes poques entrades sorolloses poden funcionar i quins errors poden detectar de debò les seves comprovacions."
        ]
      },
      tryIt: {
        en: "Click inputs to make them faulty and try to sneak a fault past the four checks. Then run 100,000 batches at once and compare the output with the inputs.",
        ca: "Fes clic a les entrades per fer-les defectuoses i intenta colar un error sense que cap comprovació se n'adoni. Després fes 100.000 lots de cop i compara la sortida amb les entrades."
      },
      papers: ["MSD", "MSC"]
    }
  },

  /*
   * Places for the map in Activities: city-level coordinates [lat, lon] and country.
   * Activities and CV entries point here with `where: "key"` (or a list of keys).
   */
  places: {
    prague: { name: { en: "Prague", ca: "Praga" }, at: [50.0875, 14.4214], country: "cz" },
    brdy: { name: "Brdy", at: [49.75, 13.9], country: "cz" },
    spalene: { name: "Spálené Poříčí", at: [49.6142, 13.6063], country: "cz" },
    toulouse: { name: { en: "Toulouse", ca: "Tolosa" }, at: [43.6045, 1.444], country: "fr" },
    carcassonne: { name: { en: "Carcassonne", ca: "Carcassona" }, at: [43.213, 2.3491], country: "fr" },
    porquerolles: { name: "Porquerolles", at: [43.0016, 6.2033], country: "fr" },
    sophia: { name: "Sophia Antipolis", at: [43.6163, 7.0552], country: "fr" },
    barcelona: { name: "Barcelona", at: [41.3874, 2.1686], country: "es" },
    viladecans: { name: "Viladecans", at: [41.3158, 2.0147], country: "es" },
    castelldefels: { name: "Castelldefels", at: [41.2794, 1.9767], country: "es" },
    london: { name: { en: "London", ca: "Londres" }, at: [51.5074, -0.1278], country: "gb" },
    oxford: { name: "Oxford", at: [51.752, -1.2577], country: "gb" },
    manchester: { name: "Manchester", at: [53.4668, -2.2339], country: "gb" },
    edinburgh: { name: { en: "Edinburgh", ca: "Edimburg" }, at: [55.9533, -3.1883], country: "gb" },
    firenze: { name: { en: "Firenze", ca: "Florència" }, at: [43.7696, 11.2558], country: "it" },
    trento: { name: "Trento", at: [46.0748, 11.1217], country: "it" },
    gottingen: { name: "Göttingen", at: [51.5413, 9.9158], country: "de" },
    konstanz: { name: { en: "Konstanz", ca: "Constança" }, at: [47.6779, 9.1732], country: "de" },
    dresden: { name: "Dresden", at: [51.0504, 13.7373], country: "de" },
    badhonnef: { name: "Bad Honnef", at: [50.6453, 7.2272], country: "de" },
    vienna: { name: { en: "Vienna", ca: "Viena" }, at: [48.2082, 16.3738], country: "at" },
    smolenice: { name: "Smolenice", at: [48.5066, 17.431], country: "sk" },
    athens: { name: { en: "Athens", ca: "Atenes" }, at: [37.9838, 23.7275], country: "gr" },
    tromso: { name: "Tromsø", at: [69.6492, 18.9553], country: "no" },
    amsterdam: { name: "Amsterdam", at: [52.3676, 4.9041], country: "nl" },
    singapore: { name: { en: "Singapore", ca: "Singapur" }, at: [1.2966, 103.7764], country: "sg" },
    oaxaca: { name: "Oaxaca", at: [17.0732, -96.7266], country: "mx" },
    mexico: { name: { en: "Mexico City", ca: "Ciutat de Mèxic" }, at: [19.4326, -99.1332], country: "mx" },
    londonon: { name: { en: "London, Ontario", ca: "London (Ontàrio)" }, at: [43.0096, -81.2737], country: "ca" }
  },

  /*
   * Activities. kind: conference | workshop | school | visit | course
   * role: "talk" | "poster" | "" (attended). Entries dated after today show as "Upcoming".
   * Event titles stay in their original language; places can be translated.
   */
  activities: [
    { date: "2027-07-25", kind: "conference", title: "ISMP 2027", place: "Amsterdam", role: "talk", where: "amsterdam" },
    { date: "2027-06-07", kind: "workshop", title: "TENORS Industrial Workshop", place: { en: "Prague", ca: "Praga" }, role: "", where: "prague" },
    { date: "2027-01-22", kind: "workshop", title: "Quantum Days, LAAS", place: { en: "Toulouse", ca: "Tolosa" }, role: "talk", where: "toulouse" },
    { date: "2026-11-25", kind: "workshop", title: "TENORS Doctoral Days", place: { en: "Firenze", ca: "Florència" }, role: "", where: "firenze" },
    { date: "2026-11-12", kind: "workshop", title: "Optimization Workshop", place: { en: "Prague", ca: "Praga" }, role: "", where: "prague" },
    { date: "2026-11-04", kind: "visit", title: "IDEADED", place: "Viladecans", role: "talk", where: "viladecans" },
    { date: "2026-10", kind: "visit", title: "HSBC", place: { en: "London", ca: "Londres" }, role: "talk", where: "london" },
    { date: "2026-10", kind: "visit", title: "Quantic, BSC", place: "Barcelona", role: "talk", where: "barcelona" },
    { date: "2026-09", kind: "visit", title: "Grup d'Informació Quàntica, UAB", place: "Barcelona", role: "talk", where: "barcelona" },
    { date: "2026-09", kind: "visit", title: "HSBC", place: { en: "Singapore", ca: "Singapur" }, role: "", where: "singapore" },
    { date: "2026-07", kind: "workshop", title: "TENORS Workshop 2", place: "Trento", role: "talk", where: "trento" },
    { date: "2026-06", kind: "conference", title: "SIAM Conference on Optimization", place: { en: "Edinburgh", ca: "Edimburg" }, role: "talk", where: "edinburgh" },
    { date: "2026-06", kind: "workshop", title: "DO Workshop", place: { en: "Carcassonne", ca: "Carcassona" }, role: "talk", where: "carcassonne" },
    { date: "2026-06", kind: "workshop", title: "IBM Quantum Optimization Workshop", place: { en: "Prague", ca: "Praga" }, role: "", where: "prague" },
    { date: "2026-05", kind: "workshop", title: "The Role of Geometry in Quantum Physics: Foundations and Emerging Technologies", place: "Oaxaca", role: "poster", where: "oaxaca" },
    { date: "2026-04", kind: "school", title: "Advanced School on Geometry of Quantum Physics", place: { en: "Ciudad de México", ca: "Ciutat de Mèxic" }, role: "", where: "mexico" },
    { date: "2026-02", kind: "school", title: "TENORS Learning Week 2", place: "Tromsø", role: "", where: "tromso" },
    { date: "2025-12", kind: "conference", title: "Quantum Algorithms and Optimization", place: { en: "Athens", ca: "Atenes" }, role: "poster", where: "athens" },
    { date: "2025-11", kind: "workshop", title: "Optimization Workshop", place: "Spálené Poříčí", role: "talk", where: "spalene" },
    { date: "2025-11", kind: "school", title: "TENSOR25", place: { en: "Pauline Church, Göttingen", ca: "Església Paulina, Göttingen" }, role: "poster", where: "gottingen" },
    { date: "2025-10", kind: "course", title: "Advanced Optimization Methods", place: { en: "Prague · Winter semester 2025", ca: "Praga · Semestre d'hivern 2025" }, role: "", where: "prague" },
    { date: "2025-09", kind: "workshop", title: "TENORS Workshop 1", place: { en: "University of Konstanz", ca: "Universitat de Constança" }, role: "poster", where: "konstanz" },
    { date: "2025-09", kind: "school", title: "VCQ & quantA Summer School", place: "TU Wien", role: "poster", where: "vienna" },
    { date: "2025-07", kind: "conference", title: "Advances in Quantum Control: Techniques, Applications, and Challenges", place: { en: "Max Planck Institute for the Physics of Complex Systems, Dresden", ca: "Institut Max Planck de Física de Sistemes Complexos, Dresden" }, role: "poster", where: "dresden" },
    { date: "2025-06", kind: "conference", title: "CEQIP", place: { en: "Smolenice Castle", ca: "Castell de Smolenice" }, role: "", where: "smolenice" },
    { date: "2025-05", kind: "school", title: "Mathematics and Physics of Quantum Computing and Quantum Learning", place: "Porquerolles", role: "poster", where: "porquerolles" },
    { date: "2025-04", kind: "conference", title: "Scalability Conference", place: { en: "University of Oxford", ca: "Universitat d'Oxford" }, role: "poster", where: "oxford" },
    { date: "2025-03", kind: "conference", title: "Operator Theory and Polynomial Optimization in Quantum Information Theory", place: "Physikzentrum Bad Honnef", role: "poster", where: "badhonnef" },
    { date: "2025-02", kind: "school", title: "TENORS Learning Week 1", place: "Inria, Université Côte d'Azur", role: "", where: "sophia" },
    { date: "2024-11", kind: "workshop", title: "Quantum Optimization Workshop", place: "Brdy", role: "talk", where: "brdy" },
    { date: "2024-11", kind: "course", title: "LMI Optimization with Applications in Control", place: { en: "Prague", ca: "Praga" }, role: "", where: "prague" }
  ],

  // CV timeline. end: null means "present".
  cv: [
    { start: "2026-09", end: "2026-10", kind: "research",
      title: { en: "PhD industrial secondment", ca: "Estada doctoral a la indústria" },
      org: "HSBC", orgUrl: "https://www.hsbc.com/", where: ["singapore", "london"] },
    { start: "2025-10", end: "2026-07", kind: "research",
      title: { en: "PhD secondment", ca: "Estada doctoral" },
      org: { en: "LAAS-CNRS, Toulouse", ca: "LAAS-CNRS, Tolosa" }, orgUrl: "https://www.laas.fr/en/", where: "toulouse",
      group: { en: "POP group", ca: "Grup POP" }, groupUrl: "https://www.laas.fr/en/teams/pop/" },
    { start: "2024-10", end: null, kind: "research",
      title: { en: "PhD in quantum control · MSCA Fellow (TENORS)", ca: "Doctorat en control quàntic · Investigador MSCA (TENORS)" },
      org: { en: "Czech Technical University in Prague", ca: "Universitat Tècnica Txeca de Praga" }, orgUrl: "https://fel.cvut.cz/en", where: "prague",
      group: { en: "Optimization group, AIC", ca: "Grup d'Optimització, AIC" }, groupUrl: "https://www.aic.fel.cvut.cz/research-areas/optimization" },
    { start: "2024-06", end: "2024-09", kind: "research",
      title: { en: "Research internship in quantum foundations", ca: "Pràctiques de recerca en fonaments de la física quàntica" },
      org: "ICFO, Barcelona", orgUrl: "https://www.icfo.eu/", where: "castelldefels",
      group: { en: "Quantum Information Theory group", ca: "Grup de Teoria de la Informació Quàntica" }, groupUrl: "https://www.icfo.eu/research-group/7/quantum-information/home/437/" },
    { start: "2023-09", end: "2024-06", kind: "education",
      title: { en: "Final-year Master's studies in Mathematics and Physics", ca: "Darrer curs del màster en Matemàtiques i Física" },
      org: { en: "University of Manchester", ca: "Universitat de Manchester" }, orgUrl: "https://www.physics.manchester.ac.uk/", where: "manchester" },
    { start: "2023-05", end: "2023-08", kind: "research",
      title: { en: "Mitacs research internship in quantum chemistry", ca: "Pràctiques de recerca Mitacs en química quàntica" },
      org: { en: "Western University, London (Ontario)", ca: "Western University, London (Ontàrio)" }, orgUrl: "https://www.uwo.ca/", where: "londonon",
      group: { en: "Staroverov group", ca: "Grup Staroverov" }, groupUrl: "https://publish.uwo.ca/~vstarove/" },
    { start: "2022-08", end: "2023-05", kind: "education",
      title: { en: "Study abroad year", ca: "Any d'estudis a l'estranger" },
      org: { en: "National University of Singapore", ca: "Universitat Nacional de Singapur" }, orgUrl: "https://nus.edu.sg/", where: "singapore" },
    { start: "2022-06", end: "2022-07", kind: "research",
      title: { en: "Research internship in quantum thermodynamics", ca: "Pràctiques de recerca en termodinàmica quàntica" },
      org: { en: "University of Manchester", ca: "Universitat de Manchester" }, orgUrl: "https://www.physics.manchester.ac.uk/", where: "manchester",
      group: { en: "Quantum Systems group", ca: "Grup de Sistemes Quàntics" }, groupUrl: "https://theory.physics.manchester.ac.uk/groups/index.php/home/groups/manqs/" },
    { start: "2020-09", end: "2022-06", kind: "education",
      title: { en: "Master's in Mathematics and Physics", ca: "Màster en Matemàtiques i Física" },
      org: { en: "University of Manchester", ca: "Universitat de Manchester" }, orgUrl: "https://www.physics.manchester.ac.uk/", where: "manchester" }
  ]
};
