export const chama_types = [
  {
    id: "merry-go-round",
    label: "Merry-go-round",
    desc: "Rotating payouts each cycle",
  },
  {
    id: "table-banking",
    label: "Table banking",
    desc: "Pool savings & issue member loans",
  },
  {
    id: "investment",
    label: "Investment club",
    desc: "Jointly invest in assets or shares",
  },
  {
    id: "welfare",
    label: "Welfare / Savings",
    desc: "Emergency support & long-term goals",
  },
] as const;

export const frequencies = [
  { id: "weekly", label: "Weekly" },
  { id: "bi-weekly", label: "Bi-weekly" },
  { id: "monthly", label: "Monthly" },
] as const;
