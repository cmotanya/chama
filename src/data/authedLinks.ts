import {
  faCoins,
  faGear,
  faHandshake,
  faHouse,
  faPeopleGroup,
  faRightFromBracket,
  faUser,
} from "@fortawesome/free-solid-svg-icons";

export const authedMobileFooterLinks: Array<{
  label: string;
  hash?: "members" | "contributions" | "loans";
  icon: typeof faHouse;
}> = [
  { label: "Overview", icon: faHouse },
  { label: "Members", hash: "members", icon: faUser },
  { label: "Contributions", hash: "contributions", icon: faCoins },
  { label: "Loans", hash: "loans", icon: faHandshake },
];

export const authedMobileFooterMoreLinks: Array<{
  label: string;
  to: "/profile" | "/settings" | "/onboarding" | "/signout";
  icon: typeof faHouse;
}> = [
  { label: "Profile", to: "/profile", icon: faUser },
  { label: "Settings", to: "/settings", icon: faGear },
  { label: "Set up a chama", to: "/onboarding", icon: faPeopleGroup },
  { label: "Sign out", to: "/signout", icon: faRightFromBracket },
];
