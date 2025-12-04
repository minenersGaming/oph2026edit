export type Status = "passed" | "failed" | "pending";
export type Groups = "clubs" | "programs" | "gifted" | "organizations";

export type UserType = {
  id: string;
  email: string;
  selectedDocumentId: string | null;
  selectedDocumentType: string | null;
};

export type review = {
  count: string;
  profile: string;
  nick: string;
  gen: string;
  contact: string;
  content: string;
};

export type dataType = {
  key: string;
  logo: string;
  status: Status;
  tag: Groups;
  name: string;
  thainame: string;
  members: string;
  ig: string;
  fb: string;
  others: string;
  section: [
    {
      text: string;
      captureimg: string;
      descimg: string;
    },
    {
      text: string;
      captureimg: string;
      descimg: string;
    },
    {
      text: string;
      captureimg: string;
      descimg: string;
    }
  ];
  reviews: review[];
};
export type gifted = {
  key: string;
  status: Status;
  tag: Groups;
  name: string;
  thainame: string;
  members: string;
  ig: string;
  fb: string;
  others: string;
  admissions: string;
  courses: string;
  interests: string;
  captureimg1: string;
  descimg1: string;
  captureimg2: string;
  descimg2: string;
  captureimg3: string;
  descimg3: string;
  reviews: review[];
  userEmail: string;
};

export type club = {
  key: string;
  tag: Groups;
  status: Status;
  clubKey: string;
  name: string;
  thainame: string;
  members: string;
  ig: string;
  fb: string;
  others: string;
  activities: string;
  benefits: string;
  working: string;
  captureimg1: string;
  descimg1: string;
  captureimg2: string;
  descimg2: string;
  captureimg3: string;
  descimg3: string;
  logo: string;
  reviews: review[];
  userEmail: string;
};

export type organization = {
  key: string;
  tag: Groups;
  status: Status;
  name: string;
  thainame: string;
  members: string;
  ig: string;
  fb: string;
  others: string;
  activities: string;
  position: string;
  working: string;
  captureimg1: string;
  descimg1: string;
  captureimg2: string;
  descimg2: string;
  captureimg3: string;
  descimg3: string;
  reviews: review[];
  userEmail: string;
};

export type program = {
  key: string;
  tag: Groups;
  status: Status;
  name: string;
  thainame: string;
  members: string;
  ig: string;
  fb: string;
  others: string;
  admissions: string;
  courses: string;
  interests: string;
  captureimg1: string;
  descimg1: string;
  captureimg2: string;
  descimg2: string;
  captureimg3: string;
  descimg3: string;
  reviews: review[];
  userEmail: string;
};
