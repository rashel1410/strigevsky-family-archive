export type EvidenceLevel = 'primary' | 'secondary' | 'family' | 'hypothesis';

export type Side = 'maternal' | 'paternal' | 'both' | 'collateral';

export type BranchKey =
  | 'Strigevsky'
  | 'Tesler'
  | 'Gutnik'
  | 'Badun'
  | 'Bezman'
  | 'Nizovsky'
  | 'Kamenetsky'
  | 'Dunayevsky'
  | 'Litvak'
  | 'Demchenko'
  | 'Pismenko'
  | 'Korol';

export interface SourceRef {
  id: string;
  title: string;
  repository: string;
  callNumber?: string;
  date?: string;
  url?: string;
  type: 'primary-photo' | 'archive-catalog' | 'revision-list' | 'geni-tree' | 'family-gedcom' | 'family-memory' | 'historical-reference' | 'holocaust-record';
  translation?: string;
  originalText?: string;
  note?: string;
}

export interface Person {
  id: string;
  name: string;
  givenName: string;
  surname: string;
  maidenName?: string;
  marriedName?: string;
  altNames?: string[];
  cyrillicName?: string;
  hebrewName?: string;
  sex: 'M' | 'F' | 'U';
  birthYear?: number;
  birthDisplay?: string;
  birthPlace?: string;
  deathYear?: number;
  deathDisplay?: string;
  deathPlace?: string;
  deceased: boolean;
  occupation?: string;
  occupationOriginal?: string;
  branch: BranchKey;
  side: Side;
  evidence: EvidenceLevel;
  generationFromRoot: number; // 0 = Rashel, 1 = parents, 2 = grandparents, ... -1 = children
  fams: string[];
  famc: string | null;
  story: string;
  notes: string[];
  dataFlag?: string;
  sources: SourceRef[];
  artifactIds?: string[];
  placeIds?: string[];
  photo?: string;
}

export interface FamilyUnit {
  id: string;
  husb: string | null;
  wife: string | null;
  children: string[];
  marriageDate?: string;
  deathOfSpouse?: boolean;
}

export interface ArtifactAnnotation {
  id: string;
  x: number; // % from left (0-100)
  y: number; // % from top (0-100)
  w: number; // % width (0-100)
  h: number; // % height (0-100)
  kind?: 'document' | 'face';
  status?: 'verified' | 'candidate';
  label: string;
  originalText?: string;
  detail: string;
  personId?: string;
}

export interface Artifact {
  id: string;
  title: string;
  subtitle: string;
  category: 'Family Photograph' | 'Studio Stamp' | 'Archival Document' | 'Synagogue & Town' | 'Landscape';
  yearDisplay: string;
  sortYear: number;
  image: string;
  location: string;
  evidence: EvidenceLevel;
  provenance: string;
  citation: string;
  sourceUrl?: string;
  originalLanguage?: string;
  transcription?: string;
  translation?: string;
  description: string;
  linkedPersonIds: string[];
  caveat?: string;
  annotations?: ArtifactAnnotation[];
}

export interface PlaceNode {
  id: string;
  name: string;
  nativeNames: string;
  country: string;
  coords: [number, number]; // [lat, lng]
  era: string;
  role: string;
  side: Side | 'regional';
  branches: BranchKey[];
  summary: string;
  communityHistory?: string;
  stats?: { label: string; value: string }[];
  archiveLinks: { label: string; url: string }[];
  linkedPersonIds: string[];
  linkedArtifactIds: string[];
}

export interface MigrationRoute {
  id: string;
  from: string;
  to: string;
  label: string;
  era: string;
  branch: string;
  confidence: 'documented' | 'historical-context' | 'family-memory';
  color: string;
  description: string;
}

export interface TimelineEvent {
  id: string;
  year: number;
  yearDisplay: string;
  title: string;
  track: 'family' | 'history';
  branch?: BranchKey | 'Both Sides';
  location: string;
  evidence?: EvidenceLevel;
  summary: string;
  linkedPersonIds?: string[];
  linkedArtifactId?: string;
  sourceUrl?: string;
}

export interface MysteryItem {
  id: string;
  title: string;
  priority: 'solved' | 'high' | 'medium' | 'lead';
  branch: BranchKey | 'Both Sides';
  summary: string;
  whyItMatters: string;
  hypotheses: string[];
  nextSteps: string[];
  elderQuestions?: string[];
  searchPortals?: { label: string; url: string }[];
  archiveLinks: { label: string; callNumber: string; url: string; note: string }[];
  linkedPersonIds: string[];
}

export interface SurnameProfile {
  branch: BranchKey;
  side: Side;
  cyrillic: string[];
  hebrew: string[];
  yiddish?: string[];
  polish?: string[];
  latinVariants: string[];
  category: string;
  etymology: string;
  etymologySource?: string;
  connectionStatus: 'Direct & Regional Records' | 'Regional Cluster Only' | 'Family Memory Only';
  attestedLocations: string;
  keyArchives: string[];
  searchLinks: { label: string; url: string }[];
}

