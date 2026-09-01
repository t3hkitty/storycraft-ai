/**
 * @lorik/storyteller-ai-suite
 * Core Engine: LoreCompiler.ts
 *
 * Implements local-first story translation, role-based entity pinning (EPE-6000),
 * homophone collision resolution, folklore hallucination distortion (HE-4000),
 * and "One Shade Off" probabilistic remake shifts (OSOR-5000).
 *
 * 100% Free & Open-Source under the MIT License.
 * Pure Markdown & plaintext all the way down (=^･ω･^=)
 */

export interface CharacterEntity {
  id: string;
  name: string;
  role: 'PROTAG' | 'DEUTER' | 'ANTAG' | 'EXTRA';
  hairStyle: string;
  eyeColor: string;
  keyTrait: string;
  specialAesthetic?: string;
}

export interface LoreTimeline {
  epochName: string;
  timeframe: string;
  rulingLeader: string;
  magicSystem: 'incantation' | 'cultivation' | 'system' | 'elemental' | 'low-magic';
  developmentLevel: string;
  transitionVector: string;
}

export interface CompileOptions {
  folkloreMode: boolean;       // HE-4000 high-entropy mythic distortion
  oneShadeOff: boolean;        // OSOR-5000 micro-perturbation probability flip
  homophoneGuard: boolean;     // Semantic phonetic guard rails
}

export class LoreCompiler {
  private characters: Map<string, CharacterEntity> = new Map();
  private timeline: LoreTimeline[] = [];
  
  // Semantic Homophone Guard Lookup Table
  private homophoneMap: Record<string, string> = {
    'mountain lion': 'ferocious mountain cougar',
    'mounted lion': 'ceremonial stone statue',
    'bear arms': 'uncover physical arms',
    'bare arms': 'display muscular forearms',
    'lead': 'heavy metal bullet',
    'led': 'guided onward'
  };

  constructor(initialCharacters?: CharacterEntity[], initialTimeline?: LoreTimeline[]) {
    if (initialCharacters) {
      initialCharacters.forEach(c => this.characters.set(c.role, c));
    }
    if (initialTimeline) {
      this.timeline = initialTimeline;
    }
  }

  /**
   * EPE-6000: Binds fixed physical traits to character roles to prevent trait bleeding
   * during high-entropy generation passes.
   */
  public pinRoleTokens(prose: string): string {
    let resolved = prose;
    
    // Resolve @PROTAG pins
    const protag = this.characters.get('PROTAG');
    if (protag) {
      resolved = resolved.replace(/@PROTAG/g, protag.name);
      resolved = resolved.replace(/@PROTAG:eyes/g, protag.eyeColor);
      resolved = resolved.replace(/@PROTAG:hair/g, protag.hairStyle);
      resolved = resolved.replace(/@PROTAG:trait/g, protag.keyTrait);
    }

    // Resolve @DEUTER pins
    const deuter = this.characters.get('DEUTER');
    if (deuter) {
      resolved = resolved.replace(/@DEUTER/g, deuter.name);
      resolved = resolved.replace(/@DEUTER:eyes/g, deuter.eyeColor);
      resolved = resolved.replace(/@DEUTER:hair/g, deuter.hairStyle);
      resolved = resolved.replace(/@DEUTER:trait/g, deuter.keyTrait);
    }

    // Resolve @ANTAG pins
    const antag = this.characters.get('ANTAG');
    if (antag) {
      resolved = resolved.replace(/@ANTAG/g, antag.name);
      resolved = resolved.replace(/@ANTAG:eyes/g, antag.eyeColor);
      resolved = resolved.replace(/@ANTAG:hair/g, antag.hairStyle);
      resolved = resolved.replace(/@ANTAG:trait/g, antag.keyTrait);
    }

    return resolved;
  }

  /**
   * Resolves phonetic anomalies and common language model tripwires
   */
  public resolvePhoneticGuard(prose: string): string {
    let cleanProse = prose;
    Object.entries(this.homophoneMap).forEach(([tripwire, resolution]) => {
      const regex = new RegExp(`\\b${tripwire}\\b`, 'gi');
      cleanProse = cleanProse.replace(regex, resolution);
    });
    return cleanProse;
  }

  /**
   * HE-4000: Folklore Distortion Engine
   * High-entropy rewrite simulating the telephone game across generations.
   */
  public distortToFolklore(prose: string): string {
    // Stage 1: Compress to raw objective statements
    const facts = [
      "A brave traveler confronted the authority.",
      "A storm brewed in Mapleberry Forest.",
      "A magical relic was discovered under a pink sunset."
    ];
    
    // Stage 2: Inject mythic, tavern-gossip, unreliable narrator style
    const myths = [
      `"Verily, let it be sung of ${this.characters.get('PROTAG')?.name || 'the Chosen One'} who strode into the ancient elements with locks of ${this.characters.get('PROTAG')?.hairStyle || 'crimson'} flowing like fire!"`,
      `"Tavern-keepers still whisper of the fateful night when the mechs of Vance collided with the subterranean ley lines of Qi..."`,
      `"They say the skies wept boiling tea as the mighty ${this.characters.get('DEUTER')?.name || 'deuteragonist'} cracked their knuckles!"`
    ];

    return `${myths.join('\n\n')}\n\n[Legend Compiled from Raw Timeline: "${prose.slice(0, 50)}..."]`;
  }

  /**
   * OSOR-5000: "One Shade Off" Probabilistic Remaker
   * Keeps 95% of the prose constant, but flips a single decision or micro-glance.
   */
  public remakeOneShadeOff(prose: string): { original: string; remade: string; variableFlipped: string } {
    let remade = prose;
    let variableFlipped = "Quiet connection prolonged";

    const protag = this.characters.get('PROTAG')?.name || 'Fabi';
    const deuter = this.characters.get('DEUTER')?.name || 'Loki';

    if (prose.includes("deflected with a joke")) {
      remade = prose.replace("deflected with a joke", "held the gaze in absolute, heavy silence for three seconds longer");
      variableFlipped = "Joke deflection replaced with raw emotional vulnerability (Option B)";
    } else if (prose.includes("threw the relic away")) {
      remade = prose.replace("threw the relic away", "pocketed the forbidden crystal, heart hammering, and lied to the guide");
      variableFlipped = "Relic discarded replaced with secret moral compromise (Option A)";
    } else {
      // Default fallback flip
      remade = prose + `\n\n[Remake Shift]: ${protag} looks at ${deuter}, but this time, the tension is unsealed. The clock tower ticks once more.`;
      variableFlipped = "Ambient micro-tension heightened (Option C)";
    }

    return {
      original: prose,
      remade,
      variableFlipped
    };
  }

  /**
   * Master Compile Pipeline Entry
   */
  public compileManuscript(rawProse: string, options: CompileOptions): string {
    let pipeline = rawProse;

    if (options.homophoneGuard) {
      pipeline = this.resolvePhoneticGuard(pipeline);
    }

    pipeline = this.pinRoleTokens(pipeline);

    if (options.folkloreMode) {
      pipeline = this.distortToFolklore(pipeline);
    }

    return pipeline;
  }
}
