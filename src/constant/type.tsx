export type Status = "passed" | "failed" | "pending";

export type clubData = {
  type: "club";
  status: Status;
  img: string;
  thaiName: string;
  engName: string;
  member: number;
  contact: {
    IG: string | null;
    FaceBook: string | null;
    other: string | null;
  };
  work: {
    img: string;
    text: string | null;
  };
  benefit: {
    img: string;
    text: string | null;
  };
  performance: {
    img: string;
    text: string | null;
  };
  review: [
    {
      img: string;
      name: string | null;
      tu: number | null;
      contact: string | null;
      text: string | null;
    },
    {
      img: string;
      name: string | null;
      tu: number | null;
      contact: string | null;
      text: string | null;
    },
    {
      img: string;
      name: string | null;
      tu: number | null;
      contact: string | null;
      text: string | null;
    }
  ];
};

export type programData = {
  type: "program";
  status: Status;
  thaiName: string;
  member: number;
  contact: {
    IG: string | null;
    FaceBook: string | null;
    other: string | null;
  };
  admission: {
    img: string;
    text: string | null;
  };
  subject: {
    img: string;
    text: string | null;
  };
  interest: {
    img: string;
    text: string | null;
  };
  review: [
    {
      img: string;
      name: string | null;
      tu: number | null;
      contact: string | null;
      text: string | null;
    },
    {
      img: string;
      name: string | null;
      tu: number | null;
      contact: string | null;
      text: string | null;
    },
    {
      img: string;
      name: string | null;
      tu: number | null;
      contact: string | null;
      text: string | null;
    }
  ];
};

export type organizeData = {
  type: "organization";
  status: Status;
  thaiName: string;
  member: number;
  contact: {
    IG: string | null;
    FaceBook: string | null;
    other: string | null;
  };
  work: {
    img: string;
    text: string | null;
  };
  position: {
    img: string;
    text: string | null;
  };
  performance: {
    img: string;
    text: string | null;
  };
  review: [
    {
      img: string;
      name: string | null;
      tu: number | null;
      contact: string | null;
      text: string | null;
    },
    {
      img: string;
      name: string | null;
      tu: number | null;
      contact: string | null;
      text: string | null;
    },
    {
      img: string;
      name: string | null;
      tu: number | null;
      contact: string | null;
      text: string | null;
    }
  ];
};
