import { describe } from "node:test";

export type Status = "passed" | "failed" | "pending";
export type Groups = "club" | "program" | "gifted" | "organization";

export type ReviewItem = {
  img: string;
  name: string;
  tu: number;
  contact: string;
  text: string;
};

export type dataType = {
  type: Groups;
  status: Status;
  id: string;
  img: string; //add initial value = null
  thaiName: string;
  engName: string;
  member: number;
  contact: {
    IG: string;
    FB: string;
    other: string;
  };
  section: [
    {
      img: string;
      description: string;
      text: string;
    },
    {
      img: string;
      description: string;
      text: string;
    },
    {
      img: string;
      description: string;
      text: string;
    }
  ];
  review: ReviewItem[]; //array
};
