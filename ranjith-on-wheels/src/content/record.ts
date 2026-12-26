// The dated record. `proof` says who else confirms it, so a reader can tell a
// fact checked by others from his own account. Add a line here and it appears
// on /record in place; nothing else has to change.
export type Proof = "press" | "own";

export const proofs: Record<Proof, string> = {
  press: "Confirmed in the press",
  own: "His own account",
};

export type Entry = { when: string; year: string; what: string; more?: string; proof: Proof; source: string };

export const record: Entry[] = [
  { year: "2020", when: "25 July 2020", what: "His father, Ramulu, dies of Covid", more: "He was an advocate in Warangal. The rides that follow are begun in his memory.", proof: "press", source: "Telangana Today, 4 September 2021. The day is his own account." },
  { year: "2021", when: "6 April 2021", what: "He rides out of Hyderabad", proof: "press", source: "Telangana Today, 4 September 2021. The day is his own account." },
  { year: "2021", when: "21 April 2021", what: "Kanyakumari, the southern tip of India, after 15 days", more: "He dedicates the ride to his father.", proof: "press", source: "Telangana Today, 4 September 2021. The day is his own account." },
  { year: "2021", when: "August 2021", what: "Over the Himalaya to Ladakh, then down to Mumbai", more: "He dedicates this ride to the actor Sonu Sood, and meets him at the end of it.", proof: "press", source: "Telangana Today, 4 September 2021" },
  { year: "2024", when: "October 2024", what: "Australia grants his visa, after refusing it twice", proof: "own", source: "His own account and videos" },
  { year: "2024", when: "12 December 2024", what: "41,400 kilometres across India and 13 countries", proof: "press", source: "Humans of Hyderabad, in his own words" },
  { year: "2025", when: "Summer 2025", what: "The road from India to England opens in Europe", proof: "own", source: "His own videos" },
  { year: "2025", when: "September 2025", what: "Injured near Trieste, he goes home for surgery", proof: "own", source: "His own videos" },
  { year: "2026", when: "August 2026", what: "He returns to the same campsite in Italy, and rides on", proof: "own", source: "His own videos" },
  { year: "2026", when: "December 2026", what: "Dubai. More than 55,000 kilometres and 36 countries", proof: "own", source: "His own count, in his own videos" },
];

export const honours: Entry[] = [
  { year: "", when: "", what: "Kakatiya Puraskaram", more: "Given by the INDUS Foundation in his home city, for his work for the environment.", proof: "own", source: "His own account" },
  { year: "", when: "", what: "Speaker at a TEDx event", more: "Invited to tell his story on stage.", proof: "own", source: "His own account" },
];

export const unsettled = [
  "Two of his 36 countries are not named on this site, because we could not confirm which they are.",
  "Distances and country counts are his own. Nobody has measured them independently.",
  "The dates of the Kakatiya Puraskaram and the TEDx talk are not given in our sources.",
];
