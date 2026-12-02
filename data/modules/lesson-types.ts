export type LessonListItem = {
  text: string;
};

export type LessonBlock =
  | {
      type: "heading";
      text: string;
    }
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "list";
      ordered?: boolean;
      items: LessonListItem[];
      depth?: number;
      start?: number;
    }
  | {
      type: "table";
      headers: string[];
      rows: string[][];
    };
