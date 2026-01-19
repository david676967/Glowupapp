/**
 * GlowUp Mirror – Ultra Detailed App Specification (GitHub Style)
 * ===============================================================
 *
 * This file is intended as a master specification for the GlowUp Mirror app.
 * It can live in:
 *   - /docs/appSpec.js
 *   - /config/appSpec.js
 *   - /spec/app.js
 *
 * It is written as a giant JavaScript object with:
 *   - meta info
 *   - modules
 *   - screens
 *   - flows
 *   - events
 *   - API contracts (pseudo)
 *   - state models
 *   - rules & constraints
 *   - monetization
 *   - moderation
 *   - online/offline behavior
 */

export const GlowUpMirrorSpec = {

  // ============================================================
  // 1. META & VISION
  // ============================================================

  meta: {
    appName: "GlowUp Mirror",
    codeName: "GLOWUP_MIRROR",
    version: "1.0.0",
    description:
      "Hybrid online/offline app som analyserer stemme, ansikt, mimikk, tekst, kropp, stil og førsteinntrykk – og gir brukeren en konkret glow‑up plan.",
    platforms: ["iOS", "Android"],
    languagesSupported: ["en", "no", "sv", "da", "de", "fr"],
    targetRegions: ["Europe", "North America", "Global (later)"],
    coreValues: [
      "Trygghet",
      "Positivitet",
      "Selvforbedring",
      "Ærlighet uten skam",
      "Teknologi som løfter, ikke dømmer"
    ],
    repoStructure: {
      docs: "/docs",
      src: "/src",
      config: "/config",
      api: "/src/api",
      modules: "/src/modules",
      screens: "/src/screens",
      components: "/src/components",
      hooks: "/src/hooks",
      store: "/src/store",
      assets: "/assets"
    }
  },

  // ============================================================
  // 2. USER PERSONAS
  // ============================================================

  personas: {
    glowUpSeeker: {
      id: "persona_glowup",
      label: "Glow‑Up Seeker",
      ageRange: "16–30",
      goals: [
        "Se bedre ut i speilet og på bilder",
        "Få bedre stil og uttrykk",
        "Føle seg mer attraktiv"
      ],
      frustrations: [
        "Vet ikke hva som kler dem",
        "Får ikke til gode selfies",
        "Usikker på hår, hud og klær"
      ]
    },
    socialOptimizer: {
      id: "persona_social",
      label: "Social Optimizer",
      ageRange: "18–35",
      goals: [
        "Bedre førsteinntrykk",
        "Mer karisma",
        "Bedre dating og sosiale situasjoner"
      ],
      frustrations: [
        "Virker nervøs",
        "Blir misforstått i tekst",
        "Høres usikker ut"
      ]
    },
    careerClimber: {
      id: "persona_career",
      label: "Career Climber",
      ageRange: "22–45",
      goals: [
        "Virke profesjonell",
        "Få jobb/forfremmelse",
        "Snakke tydelig og trygt"
      ],
      frustrations: [
        "Intervjuer går dårlig",
        "Føler seg liten i møter",
        "Vet ikke hvordan de virker på andre"
      ]
    },
    privateImprover: {
      id: "persona_private",
      label: "Private Improver",
      ageRange: "18–50",
      goals: [
        "Forbedre seg selv helt privat",
        "Ingen deling, ingen sky",
        "Full kontroll over data"
      ],
      frustrations: [
        "Stoler ikke på apper",
        "Vil ikke laste opp bilder",
        "Vil ikke ha konto"
      ]
    }
  },

  // ============================================================
  // 3. CORE MODULES
  // ============================================================

  modules: {

    // ----------------------------------------------------------
    // 3.1 VOICE ANALYSIS MODULE
    // ----------------------------------------------------------

    voiceAnalysis: {
      id: "module_voice",
      label: "Voice Analysis",
      description:
        "Analyserer brukerens stemme og hvordan den oppfattes sosialt og emosjonelt.",
      input: {
        type: "audio",
        minDurationSec: 5,
        maxDurationSec: 60,
        formats: ["wav", "mp3", "aac", "m4a"],
        contexts: ["dating", "professional", "casual", "presentation"]
      },
      metrics: {
        energy: { range: [0, 100], description: "Hvor energisk stemmen høres ut" },
        confidence: { range: [0, 100], description: "Opplevd trygghet" },
        warmth: { range: [0, 100], description: "Vennlighet og empati" },
        stress: { range: [0, 100], description: "Tension, hastverk, uro" },
        charisma: { range: [0, 100], description: "Kombinasjon av energi, variasjon og tilstedeværelse" },
        clarity: { range: [0, 100], description: "Tydelighet, artikulasjon, volum" }
      },
      derived: {
        socialTemperature: {
          values: ["cold", "neutral", "warm", "engaging"],
          description: "Overordnet sosial følelse i stemmen"
        },
        vibeCategory: {
          values: [
            "calm",
            "friendly",
            "assertive",
            "nervous",
            "energetic",
            "monotone",
            "soft",
            "intense"
          ]
        }
      },
      output: {
        profileFields: [
          "energyScore",
          "confidenceScore",
          "warmthScore",
          "stressScore",
          "charismaScore",
          "clarityScore",
          "socialTemperature",
          "vibeCategory"
        ],
        suggestionsExamples: [
          "Prøv å senke tempoet litt for å virke tryggere.",
          "Øk volumet litt for å høres mer selvsikker ut.",
          "Legg inn små pauser for å virke mer rolig.",
          "Bruk mer tonevariasjon for å virke mer engasjerende."
        ]
      },
      training: {
        exercises: [
          {
            id: "breathing_control",
            label: "Breathing Control",
            durationMin: 3,
            goal: "Redusere stress og gi roligere stemme."
          },
          {
            id: "projection_training",
            label: "Projection Training",
            durationMin: 5,
            goal: "Øke volum og tydelighet uten å skrike."
          },
          {
            id: "warmth_training",
            label: "Warmth Training",
            durationMin: 4,
            goal: "Høres mer vennlig og empatisk ut."
          },
          {
            id: "confidence_tone",
            label: "Confidence Tone",
            durationMin: 5,
            goal: "Høres mer trygg og bestemt ut."
          }
        ]
      }
    },

    // ----------------------------------------------------------
    // 3.2 FACE & EXPRESSION ANALYSIS MODULE
    // ----------------------------------------------------------

    faceExpressionAnalysis: {
      id: "module_face",
      label: "Face & Expression Analysis",
      description:
        "Analyserer ansikt, mimikk, uttrykk, trygghet og fotogenitet i video.",
      input: {
        type: "video",
        minDurationSec: 3,
        maxDurationSec: 15,
        requirements: [
          "front camera",
          "decent lighting",
          "face visible",
          "no heavy filters"
        ]
      },
      metrics: {
        openness: { range: [0, 100], description: "Hvor åpen og tilgjengelig du virker" },
        smileAuthenticity: { range: [0, 100], description: "Hvor ekte smilet ser ut" },
        confidence: { range: [0, 100], description: "Opplevd trygghet i ansikt og kropp" },
        engagement: { range: [0, 100], description: "Hvor interessert og tilstede du virker" },
        photogenicScore: { range: [0, 100], description: "Hvor godt ansiktet fungerer på kamera" }
      },
      microExpressions: [
        "eyeContact",
        "jawTension",
        "eyebrowMovement",
        "lipTension",
        "headTilt",
        "blinkRate"
      ],
      output: {
        profileFields: [
          "opennessScore",
          "smileAuthenticityScore",
          "confidenceScore",
          "engagementScore",
          "photogenicScore"
        ],
        suggestionsExamples: [
          "Løft haken litt for å virke mer trygg.",
          "Slapp av i kjeven for et mer naturlig uttrykk.",
          "Se mer direkte inn i kamera for bedre kontakt.",
          "Bruk et mykere smil for å virke mer ekte."
        ]
      },
      mirrorMode: {
        enabled: true,
        offlineCapable: true,
        description:
          "Sanntids speilmodus som gir visuelle hint om vinkel, smil og uttrykk.",
        overlays: [
          "faceOutline",
          "smileGuide",
          "headAngleGuide",
          "eyeContactIndicator"
        ]
      }
    },

    // ----------------------------------------------------------
    // 3.3 TEXT ANALYSIS MODULE
    // ----------------------------------------------------------

    textAnalysis: {
      id: "module_text",
      label: "Text & Communication Analysis",
      description:
        "Analyserer tekst (meldinger, bios, e‑poster) for tone, klarhet og hvordan det oppfattes.",
      input: {
        types: ["datingBio", "chatMessage", "socialCaption", "emailIntro"],
        maxLength: 4000
      },
      analysis: {
        toneCategories: [
          "warm",
          "cold",
          "neutral",
          "playful",
          "serious",
          "confident",
          "needy",
          "formal",
          "casual"
        ],
        metrics: {
          clarity: { range: [0, 100], description: "Hvor lett teksten er å forstå" },
          professionalism: { range: [0, 100], description: "Hvor profesjonell teksten virker" },
          attractiveness: { range: [0, 100], description: "Hvor interessant/tiltrekkende teksten virker (dating)" },
          friendliness: { range: [0, 100], description: "Hvor vennlig teksten virker" }
        }
      },
      output: {
        toneBreakdown: true,
        perceptionSummary: true,
        suggestions: true,
        constraints: [
          "Må ikke endre personlighet",
          "Må alltid vise originaltekst",
          "Brukeren må godkjenne endringer"
        ]
      }
    },

    // ----------------------------------------------------------
    // 3.4 APPEARANCE & BODY OPTIMIZATION MODULE
    // ----------------------------------------------------------

    appearanceBody: {
      id: "module_appearance",
      label: "Appearance & Body Optimization",
      description:
        "Hjelper brukeren å se bedre ut i virkeligheten – hår, hud, klær, kropp, stil.",
      input: {
        photosRequired: ["face", "fullBody"],
        optional: ["sideProfile"],
        bodyData: ["height", "weight", "goals"],
        stylePreferences: ["street", "casual", "formal", "minimal", "sporty"]
      },
      analysis: {
        faceShape: [
          "oval",
          "round",
          "square",
          "heart",
          "diamond",
          "rectangle"
        ],
        skinType: ["dry", "oily", "combination", "normal", "sensitive"],
        hairType: ["straight", "wavy", "curly", "coily"],
        bodyTypeApprox: ["ectomorph", "mesomorph", "endomorph"],
        proportions: [
          "longLegs",
          "longTorso",
          "broadShoulders",
          "narrowShoulders",
          "wideHips",
          "narrowHips"
        ]
      },
      output: {
        hairSuggestions: {
          enabled: true,
          examples: [
            "Kort fade med volum på toppen",
            "Mellomlang frisyre med tekstur",
            "Langt hår med myke bølger"
          ]
        },
        beardSuggestions: {
          enabled: true,
          examples: [
            "Kort skjegg med tydelig linje",
            "Stubb for mer markert kjeve",
            "Rentbarbert for renere uttrykk"
          ]
        },
        glassesSuggestions: {
          enabled: true,
          examples: [
            "Runde briller for å myke opp kantete ansikt",
            "Rektangulære briller for å definere runde ansikt"
          ]
        },
        colorPalette: {
          enabled: true,
          categories: ["warm", "cool", "neutral"],
          examples: [
            "Du kler varme jordtoner",
            "Du kler kalde blåtoner",
            "Du kler nøytrale grå og hvit"
          ]
        },
        skincareRoutine: {
          enabled: true,
          levels: ["basic", "intermediate", "advanced"]
        },
        clothingCuts: {
          enabled: true,
          examples: [
            "Slim fit bukser",
            "Rett passform t‑skjorter",
            "Lengre jakker for å balansere proporsjoner"
          ]
        },
        outfitSuggestions: {
          enabled: true,
          contexts: ["casual", "date", "interview", "party"]
        },
        postureTips: {
          enabled: true,
          examples: [
            "Rett opp ryggen",
            "Trekk skuldrene litt tilbake",
            "Unngå å lene hodet for mye frem"
          ]
        }
      },
      constraints: {
        noBodyShaming: true,
        languageStyle: "supportive",
        focusOnEnhancementNotCriticism: true
      }
    },

    // ----------------------------------------------------------
    // 3.5 FIRST IMPRESSION & SOCIAL PROFILE MODULE
    // ----------------------------------------------------------

    firstImpression: {
      id: "module_firstImpression",
      label: "First Impression & Social Profile",
      description:
        "Kombinerer stemme, ansikt, tekst og stil til en helhetlig sosial profil.",
      inputs: [
        "voiceAnalysis",
        "faceExpressionAnalysis",
        "textAnalysis",
        "appearanceBody"
      ],
      scores: {
        overall: { range: [0, 100] },
        dating: { range: [0, 100] },
        professional: { range: [0, 100] },
        casual: { range: [0, 100] }
      },
      profile: {
        strengths: [],
        weaknesses: [],
        vibeLabels: [
          "friendly",
          "calm",
          "confident",
          "reserved",
          "energetic",
          "intense",
          "soft",
          "serious"
        ]
      },
      modes: {
        datingMode: {
          enabled: true,
          analyzes: ["photos", "bio", "messages"],
          output: [
            "datingFirstImpressionScore",
            "photoAttractivenessScore",
            "bioClarityScore",
            "messageToneScore"
          ]
        },
        interviewMode: {
          enabled: true,
          analyzes: ["introPitch", "posture", "voice", "wording"],
          output: [
            "interviewConfidenceScore",
            "professionalToneScore",
            "clarityScore"
          ]
        },
        socialMode: {
          enabled: true,
          analyzes: ["generalPresence"],
          output: ["socialComfortScore", "approachabilityScore"]
        }
      }
    },

    // ----------------------------------------------------------
    // 3.6 GLOWUP PLAN & COACHING MODULE
    // ----------------------------------------------------------

    glowUpPlan: {
      id: "module_glowup",
      label: "GlowUp Plans & Coaching",
      description:
        "Genererer personlige glow‑up planer basert på analyser og mål.",
      planTypes: {
        mini7: {
          id: "plan_7",
          durationDays: 7,
          difficulty: "easy",
          dailyTimeMin: 5
        },
        standard30: {
          id: "plan_30",
          durationDays: 30,
          difficulty: "medium",
          dailyTimeMin: 10
        },
        extended60: {
          id: "plan_60",
          durationDays: 60,
          difficulty: "hard",
          dailyTimeMin: 15
        },
        intense90: {
          id: "plan_90",
          durationDays: 90,
          difficulty: "intense",
          dailyTimeMin: 20
        }
      },
      taskCategories: [
        "voiceTraining",
        "postureTraining",
        "expressionPractice",
        "styleTweaks",
        "textRewrites",
        "selfReflection",
        "photoPractice"
      ],
      progressTracking: {
        beforeAfterSnapshots: true,
        reAnalysisDays: [7, 14, 30, 60, 90],
        visualProgressCharts: true
      },
      vibeCoach: {
        enabled: true,
        dailyTipsExamples: [
          "I dag: snakk 10% saktere i én samtale.",
          "I dag: øv på et mykere smil i 1 minutt.",
          "I dag: skriv én melding med mer selvsikker tone."
        ]
      }
    },

    // ----------------------------------------------------------
    // 3.7 COMMUNITY & HELP FORUM MODULE
    // ----------------------------------------------------------

    community: {
      id: "module_community",
      label: "GlowUp Community",
      description:
        "Et positivt, moderert fellesskap hvor brukere kan hjelpe hverandre.",
      postTypes: [
        "photoHelp",
        "textHelp",
        "voiceHelp",
        "styleHelp",
        "generalQuestion",
        "progressShare"
      ],
      postStructure: {
        requiredFields: ["title", "category", "content"],
        optionalFields: ["photos", "audio", "video", "tags"]
      },
      feedbackFormat: {
        sections: ["whatsGood", "whatCanImprove", "howToImprove"],
        rules: [
          "Alltid start med noe positivt",
          "Kun konstruktiv kritikk",
          "Ingen personangrep"
        ]
      },
      moderation: {
        aiFilters: [
          "insults",
          "harassment",
          "bodyShaming",
          "sexualHarassment",
          "hateSpeech",
          "doxxing",
          "sarcasmThatCanHurt"
        ],
        actions: {
          autoBlock: true,
          autoHide: true,
          warnUser: true,
          tempMute: true,
          banUser: true
        },
        positivityRules: [
          "Ingen stygge kommentarer",
          "Ingen mobbing",
          "Ingen kroppsshaming",
          "Ingen nedsettende språk",
          "Kun hjelpende intensjon"
        ]
      },
      reputationSystem: {
        enabled: true,
        roles: ["member", "helper", "trustedHelper", "moderator"],
        points: {
          upvote: 1,
          acceptedAnswer: 5,
          reportValid: 2
        }
      }
    },

    // ----------------------------------------------------------
    // 3.8 ONLINE/OFFLINE SYSTEM MODULE
    // ----------------------------------------------------------

    onlineOffline: {
      id: "module_onlineOffline",
      label: "Online/Offline System",
      description:
        "Styrer hvordan appen fungerer med og uten nett, og hvordan data håndteres.",
      modes: {
        online: {
          label: "Online Mode",
          features: [
            "community",
            "cloudAIAnalysis",
            "accountSync",
            "premiumManagement",
            "pushNotifications",
            "remoteConfig"
          ],
          dataHandling: {
            requiresAccount: true,
            consentForUploads: true,
            dataDeletionAvailable: true
          }
        },
        offline: {
          label: "Offline Mode",
          features: [
            "mirrorMode",
            "basicVoicePractice",
            "offlineTips",
            "localNotes",
            "simplePostureGuidance"
          ],
          guarantees: [
            "Ingen data forlater enheten",
            "Ingen opplasting",
            "Ingen konto nødvendig"
          ]
        }
      }
    }
  },

  // ============================================================
  // 4. SCREENS & UI FLOWS
  // ============================================================

  screens: {
    onboarding: {
      id: "screen_onboarding",
      steps: [
        "Welcome",
        "ChooseLanguage",
        "ChooseModeOnlineOffline",
        "SelectGoals",
        "QuickIntroAnalysis"
      ]
    },
    home: {
      id: "screen_home",
      sections: [
        "TodaySummary",
        "GlowUpPlanProgress",
        "QuickActions",
        "CommunityHighlights"
      ]
    },
    analysisHub: {
      id: "screen_analysisHub",
      tabs: [
        "Voice",
        "Face",
        "Text",
        "Appearance",
        "FirstImpression"
      ]
    },
    community: {
      id: "screen_community",
      tabs: [
        "Feed",
        "MyPosts",
        "AskForHelp",
        "Search"
      ]
    },
    offlineMode: {
      id: "screen_offline",
      sections: [
        "MirrorMode",
        "VoicePractice",
        "OfflineTips",
        "LocalNotes"
      ]
    }
  },

  // ============================================================
  // 5. EVENTS & STATE MODEL
  // ============================================================

  events: {
    user: [
      "USER_SIGNUP",
      "USER_LOGIN",
      "USER_LOGOUT",
      "USER_SWITCH_MODE",
      "USER_UPDATE_PROFILE"
    ],
    analysis: [
      "VOICE_ANALYSIS_STARTED",
      "VOICE_ANALYSIS_COMPLETED",
      "FACE_ANALYSIS_STARTED",
      "FACE_ANALYSIS_COMPLETED",
      "TEXT_ANALYSIS_COMPLETED",
      "APPEARANCE_ANALYSIS_COMPLETED"
    ],
    community: [
      "POST_CREATED",
      "POST_REPORTED",
      "COMMENT_ADDED",
      "COMMENT_FLAGGED",
      "USER_MUTED",
      "USER_BANNED"
    ],
    monetization: [
      "SUBSCRIPTION_STARTED",
      "SUBSCRIPTION_RENEWED",
      "SUBSCRIPTION_CANCELLED",
      "ONE_TIME_PURCHASE_COMPLETED"
    ]
  },

  stateModel: {
    user: {
      id: null,
      mode: "online | offline",
      language: "en | no | ...",
      goals: [],
      premium: false
    },
    analysis: {
      lastVoiceAnalysis: null,
      lastFaceAnalysis: null,
      lastTextAnalysis: null,
      lastAppearanceAnalysis: null,
      firstImpressionProfile: null
    },
    community: {
      myPosts: [],
      feed: [],
      notifications: []
    },
    glowUp: {
      activePlan: null,
      progress: {},
      completedPlans: []
    }
  },

  // ============================================================
  // 6. MONETIZATION
  // ============================================================

  monetization: {
    freeTier: {
      label: "Free",
      features: [
        "Basic voice analysis (limited per day)",
        "Basic face analysis",
        "Basic text analysis",
        "Basic appearance tips",
        "Limited community access",
        "Offline mode (basic content)"
      ]
    },
    premiumTier: {
      label: "Premium",
      type: "subscription",
      billingCycles: ["monthly", "yearly"],
      features: [
        "Unlimited analyses",
        "Advanced GlowUp plans (30/60/90 days)",
        "Full Dating Mode",
        "Full Interview Mode",
        "Deep style and body analysis",
        "Priority in community",
        "Extra offline content packs"
      ]
    },
    oneTimePurchases: [
      {
        id: "pack_interview_mastery",
        label: "Interview Mastery Pack",
        includes: ["Interview Mode boost", "Extra exercises", "Templates"]
      },
      {
        id: "pack_dating_overhaul",
        label: "Dating Profile Overhaul Pack",
        includes: ["Bio rewrite", "Photo guidance", "Message templates"]
      },
      {
        id: "pack_camera_confidence",
        label: "Camera Confidence Pack",
        includes: ["Mirror mode drills", "Pose library", "Expression training"]
      }
    ]
  }
};
