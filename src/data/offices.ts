export type Office = {
  city: string;
  state: string;
  type: "Head Office" | "Branch Office";
  address: string;
  gstin?: string;
  mapQuery: string;
};

export const OFFICES: Office[] = [
  {
    city: "Rajasthan",
    state: "Rajasthan",
    type: "Head Office",
    address: "Plot No 1-A Cabin -1 Ground Floor Kusum Vihar Vatika Road Jaipur 302022",
    gstin: "",
    mapQuery: "Plot No 1-A Cabin -1 Ground Floor Kusum Vihar Vatika Road Jaipur 302022",
  },
  {
    city: "Haryana",
    state: "Haryana",
    type: "Branch Office",
    address: "G-001/301 Gali No. 4, Near by Axis Bank Rattan Vihar, Rajinder Park Gurugram 122017",
    gstin: "",
    mapQuery: "G-001/301 Gali No. 4, Near by Axis Bank Rattan Vihar, Rajinder Park Gurugram 122017",
  },
  {
    city: "Gujarat",
    state: "Gujarat",
    type: "Branch Office",
    address: "A-610 World Trade Tower Behind Skoda Showroom Ahmedabad 380051",
    gstin: "",
    mapQuery: "A-610 World Trade Tower Behind Skoda Showroom Ahmedabad 380051",
  },
  {
    city: "Delhi",
    state: "Delhi",
    type: "Branch Office",
    address: "55 2nd Floor Lane-2, Westend Marg, Near Saket Metro Station New Delhi 110030",
    gstin: "",
    mapQuery: "55 2nd Floor Lane-2, Westend Marg, Near Saket Metro Station New Delhi 110030",
  },
  {
    city: "Karnataka",
    state: "Karnataka",
    type: "Branch Office",
    address: "Shop No 4 D. No 42 Lokere Mansoon Beside Old Post Office Mundargi Industrial Area Ballari 583102",
    gstin: "",
    mapQuery: "Shop No 4 D. No 42 Lokere Mansoon Beside Old Post Office Mundargi Industrial Area Ballari 583102",
  },
  {
    city: "Maharashtra",
    state: "Maharashtra",
    type: "Branch Office",
    address: "Shop No.4, G. Floor, Laxmi Narayan Building Cee Central Hanuman, Navender Gali Latur 413512",
    gstin: "",
    mapQuery: "Shop No.4, G. Floor, Laxmi Narayan Building Cee Central Hanuman, Navender Gali Latur 413512",
  },
];
