// Index

export type RoadmapListItem =
  | { type: "groupHeader"; groupId: string; groupTitle: string }
  | {
      type: "topic";
      groupId: string;
      groupTitle: string;
      topicId: string;
      topicTitle: string;
    };