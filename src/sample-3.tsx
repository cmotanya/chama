// import {
//   faArrowRightFromBracket,
//   faCoins,
//   faEllipsis,
//   faHandshake,
//   faHouse,
//   faPeopleGroup,
//   faPlus,
//   faSliders,
//   faUser,
//   faUserGear,
// } from "@fortawesome/free-solid-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { Link, useRouterState } from "@tanstack/react-router";
// import ThemeToggle from "#/components/theme/theme-toggle";

// const dashboardLinks: Array<{
//   label: string;
//   hash?: "members" | "contributions" | "loans";
//   icon: typeof faHouse;
// }> = [
//   { label: "Overview", icon: faHouse },
//   { label: "Members", hash: "members", icon: faUser },
//   { label: "Contributions", hash: "contributions", icon: faCoins },
//   { label: "Loans", hash: "loans", icon: faHandshake },
// ];

// export function AuthedFooter() {
//   const pathname = useRouterState({
//     select: (state) => state.location.pathname,
//   });
//   const hash = useRouterState({
//     select: (state) => state.location.hash,
//   });

//   const dashboardIsActive = (targetHash?: string) =>
//     pathname === "/dashboard" &&
//     (targetHash ? hash === `#${targetHash}` : !hash);

//   return (
//     <>
//       <aside className="border-border bg-card hidden w-64 shrink-0 flex-col border-r shadow-[4px_0_24px_rgba(15,23,42,0.03)] lg:sticky lg:top-16 lg:flex lg:h-[calc(100dvh-4rem)] xl:w-72">
//         <div className="border-border border-b p-4">
//           <div className="bg-background flex items-center gap-3 rounded-2xl border p-3.5">
//             <span className="bg-primary-surface text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
//               <FontAwesomeIcon icon={faPeopleGroup} aria-hidden="true" />
//             </span>
//             <span className="min-w-0">
//               <span className="block truncate text-sm font-bold">
//                 Umoja Investment Group
//               </span>
//               <span className="text-muted-foreground block text-[11px]">
//                 Administrator · Treasurer
//               </span>
//             </span>
//           </div>
//         </div>

//         <nav
//           aria-label="Main navigation"
//           className="flex-1 overflow-y-auto p-3"
//         >
//           <p className="text-muted-foreground px-3 pb-2 text-[10px] font-bold tracking-[0.16em] uppercase">
//             Workspace
//           </p>
//           <div className="space-y-1">
//             {dashboardLinks.map((item) => {
//               const active = dashboardIsActive(item.hash);
//               return (
//                 <Link
//                   key={item.label}
//                   to="/dashboard"
//                   hash={item.hash ?? ""}
//                   aria-current={active ? "page" : undefined}
//                   className={`focus-visible:ring-ring flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none ${
//                     active
//                       ? "bg-primary-surface text-primary ring-primary-surface shadow-sm ring-1"
//                       : "text-muted-foreground hover:bg-muted hover:text-foreground"
//                   }`}
//                 >
//                   <FontAwesomeIcon
//                     icon={item.icon}
//                     className="w-4"
//                     aria-hidden="true"
//                   />
//                   {item.label}
//                 </Link>
//               );
//             })}
//           </div>

//           <p className="text-muted-foreground mt-7 px-3 pb-2 text-[10px] font-bold tracking-[0.16em] uppercase">
//             Account
//           </p>
//           <div className="space-y-1">
//             <SidebarRouteLink
//               to="/profile"
//               label="Profile"
//               icon={faUser}
//               active={pathname === "/profile"}
//             />
//             <SidebarRouteLink
//               to="/settings"
//               label="Settings"
//               icon={faUserGear}
//               active={pathname === "/settings"}
//             />
//           </div>
//         </nav>

//         <div className="border-border space-y-1.5 border-t p-3">
//           <div className="bg-background border-border flex min-h-12 items-center justify-between gap-2 rounded-2xl border px-3">
//             <span className="flex items-center gap-3 text-xs font-semibold">
//               <FontAwesomeIcon
//                 icon={faSliders}
//                 className="text-muted-foreground w-4"
//                 aria-hidden="true"
//               />
//               Appearance mode
//             </span>
//             <ThemeToggle className="size-9 rounded-xl border-0 bg-transparent" />
//           </div>
//           <SidebarRouteLink
//             to="/onboarding"
//             label="Set up a chama"
//             icon={faPlus}
//             active={pathname === "/onboarding"}
//             prominent
//           />
//           <SidebarRouteLink
//             to="/signout"
//             label="Sign out"
//             icon={faArrowRightFromBracket}
//             active={false}
//             danger
//           />
//         </div>
//       </aside>

//       <footer className="border-border bg-card/95 fixed inset-x-0 bottom-0 z-30 border-t pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_28px_rgba(15,23,42,0.06)] backdrop-blur-xl lg:hidden">
//         <nav
//           aria-label="Main navigation"
//           className="mx-auto grid min-h-[4.25rem] w-full max-w-xl grid-cols-5 items-center gap-1 px-2"
//         >
//           {dashboardLinks.map((item) => {
//             const active = dashboardIsActive(item.hash);
//             return (
//               <Link
//                 key={item.label}
//                 to="/dashboard"
//                 hash={item.hash ?? ""}
//                 aria-current={active ? "page" : undefined}
//                 className={`focus-visible:ring-ring flex min-h-12 flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[10px] font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none sm:text-xs ${
//                   active
//                     ? "bg-primary-surface text-primary"
//                     : "text-muted-foreground hover:bg-muted hover:text-foreground"
//                 }`}
//               >
//                 <FontAwesomeIcon
//                   icon={item.icon}
//                   className="text-base"
//                   aria-hidden="true"
//                 />
//                 <span>{item.label}</span>
//               </Link>
//             );
//           })}

//           <details className="group relative">
//             <summary className="text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring flex min-h-12 cursor-pointer list-none flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[9px] font-semibold focus-visible:ring-2 focus-visible:outline-none sm:text-xs [&::-webkit-details-marker]:hidden">
//               <FontAwesomeIcon
//                 icon={faEllipsis}
//                 className="text-base"
//                 aria-hidden="true"
//               />
//               <span>More</span>
//             </summary>
//             <div className="border-border bg-card absolute right-0 bottom-full mb-3 min-w-60 rounded-3xl border p-2 shadow-2xl">
//               <Link
//                 to="/profile"
//                 className="focus-visible:ring-ring hover:bg-muted flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none"
//               >
//                 <FontAwesomeIcon
//                   icon={faUser}
//                   className="text-primary w-4"
//                   aria-hidden="true"
//                 />
//                 Profile
//               </Link>
//               <Link
//                 to="/settings"
//                 className="focus-visible:ring-ring hover:bg-muted flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none"
//               >
//                 <FontAwesomeIcon
//                   icon={faUserGear}
//                   className="text-primary w-4"
//                   aria-hidden="true"
//                 />
//                 Settings
//               </Link>
//               <div className="border-border mx-2 my-1 border-t" />
//               <div className="bg-background border-border flex min-h-12 items-center justify-between gap-3 rounded-xl border px-3">
//                 <span className="text-xs font-semibold">Appearance</span>
//                 <ThemeToggle className="size-10 rounded-xl border-0 bg-transparent" />
//               </div>
//               <div className="border-border mx-2 my-1 border-t" />
//               <Link
//                 to="/onboarding"
//                 className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold shadow-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
//               >
//                 <FontAwesomeIcon
//                   icon={faPeopleGroup}
//                   className="text-primary w-4"
//                   aria-hidden="true"
//                 />
//                 Set up a chama
//               </Link>
//               <Link
//                 to="/signout"
//                 className="text-error hover:bg-error-surface focus-visible:ring-ring flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none"
//               >
//                 <FontAwesomeIcon
//                   icon={faArrowRightFromBracket}
//                   className="text-primary w-4"
//                   aria-hidden="true"
//                 />
//                 Sign out
//               </Link>
//             </div>
//           </details>
//         </nav>
//       </footer>
//     </>
//   );
// }

// function SidebarRouteLink({
//   to,
//   label,
//   icon,
//   active,
//   prominent = false,
//   danger = false,
// }: {
//   to: "/profile" | "/settings" | "/onboarding" | "/signout";
//   label: string;
//   icon: typeof faUser;
//   active: boolean;
//   prominent?: boolean;
//   danger?: boolean;
// }) {
//   return (
//     <Link
//       to={to}
//       aria-current={active ? "page" : undefined}
//       className={`focus-visible:ring-ring flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none ${
//         active
//           ? "bg-primary-surface text-primary ring-primary-surface shadow-sm ring-1"
//           : prominent
//             ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
//             : danger
//               ? "text-error hover:bg-error-surface"
//               : "text-muted-foreground hover:bg-muted hover:text-foreground"
//       }`}
//     >
//       <FontAwesomeIcon icon={icon} className="w-4" aria-hidden="true" />
//       {label}
//     </Link>
//   );
// }
