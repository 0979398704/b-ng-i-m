
export interface Student {
  id: string;
  stt: number;
  soThi: string;
  capThi: string;
}

export interface Subject {
  id: string;
  name: string;
}

export interface Scores {
  [studentId: string]: {
    [subjectId: string]: string; // Use string to handle empty input and partial numbers
  };
}
