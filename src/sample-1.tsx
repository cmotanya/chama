// import { useEffect, useRef, useState } from "react";
// import {
//   faBell,
//   faCoins,
//   faEye,
//   faEyeSlash,
//   faHandshake,
//   faHouse,
//   faMagnifyingGlass,
//   faPlus,
//   faUser,
//   faUserGear,
//   faXmark,
// } from "@fortawesome/free-solid-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { Link } from "@tanstack/react-router";

// import { useBalanceVisibility } from "#/components/balance-visibility";
// import { cn, getInitials } from "#/lib/utils";

// interface AuthedHeaderProps {
//   userName: string;
//   hasNotifications?: boolean;
// }

// const searchItems = [
//   { label: "Overview", to: "/dashboard", hash: "", icon: faHouse },
//   { label: "Members", to: "/dashboard", hash: "members", icon: faUser },
//   {
//     label: "Contributions",
//     to: "/dashboard",
//     hash: "contributions",
//     icon: faCoins,
//   },
//   { label: "Loans", to: "/dashboard", hash: "loans", icon: faHandshake },
//   {
//     label: "Pending actions",
//     to: "/dashboard",
//     hash: "pending",
//     icon: faBell,
//   },
//   { label: "Profile", to: "/profile", icon: faUser },
//   { label: "Settings", to: "/settings", icon: faUserGear },
//   { label: "Set up a chama", to: "/onboarding", icon: faPlus },
// ] as const;

// const focusRing = "focus-visible:ring-ring outline-none focus-visible:ring-2";

// const actionClass = cn(
//   focusRing,
//   "text-muted-foreground hover:bg-background hover:text-foreground relative flex size-10 cursor-pointer items-center justify-center rounded-full transition active:scale-90",
// );

// export function AuthedHeader({
//   userName,
//   hasNotifications = false,
// }: AuthedHeaderProps) {
//   const { hidden, toggle } = useBalanceVisibility();
//   const [query, setQuery] = useState("");
//   const [searchFocused, setSearchFocused] = useState(false);
//   const searchInputRef = useRef<HTMLInputElement>(null);

//   const results = searchItems.filter((item) =>
//     item.label.toLowerCase().includes(query.trim().toLowerCase()),
//   );

//   useEffect(() => {
//     const handleShortcut = (event: KeyboardEvent) => {
//       if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
//         event.preventDefault();
//         setSearchFocused(true);
//         searchInputRef.current?.focus();
//       }
//     };

//     window.addEventListener("keydown", handleShortcut);
//     return () => window.removeEventListener("keydown", handleShortcut);
//   }, []);

//   const closeSearch = () => {
//     setSearchFocused(false);
//     setQuery("");
//     searchInputRef.current?.blur();
//   };

//   return (
//     <header className="border-border/60 bg-background/90 sticky top-0 z-50 border-b pt-[env(safe-area-inset-top)] shadow-[0_1px_8px_rgba(15,23,42,0.04)] backdrop-blur-xl">
//       <div className="mx-auto flex h-16 max-w-[1600px] items-center gap-3 px-3 sm:gap-4 sm:px-6 lg:px-8">
//         <div
//           className="relative min-w-0 flex-1"
//           onBlur={(event) => {
//             if (
//               !event.currentTarget.contains(event.relatedTarget as Node | null)
//             ) {
//               setSearchFocused(false);
//             }
//           }}
//           onFocus={() => setSearchFocused(true)}
//         >
//           <div className="border-border bg-card focus-within:border-primary/40 focus-within:ring-ring/25 relative flex h-11 items-center gap-3 rounded-2xl border px-3.5 shadow-sm transition focus-within:ring-4 sm:h-12 sm:px-4">
//             <FontAwesomeIcon
//               icon={faMagnifyingGlass}
//               className="text-muted-foreground shrink-0 text-sm"
//               aria-hidden="true"
//             />
//             <input
//               ref={searchInputRef}
//               type="text"
//               role="searchbox"
//               value={query}
//               onChange={(event) => setQuery(event.target.value)}
//               onKeyDown={(event) => {
//                 if (event.key === "Escape") closeSearch();
//               }}
//               placeholder="Search pages and sections..."
//               aria-label="Search SmartChama"
//               aria-controls="header-search-results"
//               autoComplete="off"
//               className="placeholder:text-muted-foreground h-full min-w-0 flex-1 bg-transparent text-sm outline-none"
//             />
//             {query && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   setQuery("");
//                   searchInputRef.current?.focus();
//                 }}
//                 aria-label="Clear search"
//                 className="text-muted-foreground hover:bg-muted flex size-7 shrink-0 items-center justify-center rounded-lg"
//               >
//                 <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
//               </button>
//             )}
//             <kbd className="border-border bg-background text-muted-foreground hidden shrink-0 rounded-md border px-1.5 py-0.5 text-[10px] font-semibold lg:block">
//               Ctrl K
//             </kbd>
//           </div>

//           {searchFocused && (
//             <div
//               id="header-search-results"
//               // Keeps the input focused, so Safari doesn't close the list first
//               onMouseDown={(event) => event.preventDefault()}
//               className="border-border bg-card absolute inset-x-0 top-full z-50 mt-2 max-h-[min(70vh,28rem)] overflow-y-auto rounded-2xl border p-2 shadow-2xl"
//             >
//               {results.length ? (
//                 <>
//                   <p className="text-muted-foreground px-3 pt-2 pb-1 text-[10px] font-bold tracking-[0.14em] uppercase">
//                     {query ? "Results" : "Quick links"}
//                   </p>
//                   <ul className="space-y-1">
//                     {results.map((item) => (
//                       <li key={item.label}>
//                         <Link
//                           to={item.to}
//                           hash={"hash" in item ? item.hash : undefined}
//                           onClick={closeSearch}
//                           className={cn(
//                             focusRing,
//                             "hover:bg-muted flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors",
//                           )}
//                         >
//                           <span className="bg-primary-surface text-primary flex size-8 shrink-0 items-center justify-center rounded-lg">
//                             <FontAwesomeIcon
//                               icon={item.icon}
//                               aria-hidden="true"
//                             />
//                           </span>
//                           {item.label}
//                         </Link>
//                       </li>
//                     ))}
//                   </ul>
//                 </>
//               ) : (
//                 <p className="text-muted-foreground px-3 py-7 text-center text-sm">
//                   No matching pages found.
//                 </p>
//               )}
//             </div>
//           )}
//         </div>

//         <div className="flex shrink-0 items-center gap-1 sm:gap-2">
//           <div className="bg-muted/70 flex items-center gap-0.5 rounded-full p-1">
//             <button
//               type="button"
//               onClick={toggle}
//               aria-label={hidden ? "Show balances" : "Hide balances"}
//               title={hidden ? "Show balances" : "Hide balances"}
//               className={cn(
//                 actionClass,
//                 hidden && "bg-background text-primary shadow-sm",
//               )}
//             >
//               <FontAwesomeIcon
//                 icon={hidden ? faEyeSlash : faEye}
//                 aria-hidden="true"
//               />
//             </button>

//             <Link
//               to="/dashboard"
//               hash="pending"
//               aria-label={
//                 hasNotifications ? "Pending actions, new" : "Pending actions"
//               }
//               className={actionClass}
//             >
//               <FontAwesomeIcon icon={faBell} aria-hidden="true" />
//               {hasNotifications && (
//                 <span
//                   className="bg-error ring-muted absolute top-2 right-2 size-2 rounded-full ring-2"
//                   aria-hidden="true"
//                 />
//               )}
//             </Link>
//           </div>

//           <Link
//             to="/profile"
//             aria-label={`${userName} profile`}
//             title={userName}
//             className={cn(
//               focusRing,
//               "bg-primary-surface text-primary ring-primary/40 ring-offset-background flex size-10 items-center justify-center rounded-full text-xs font-extrabold ring-2 ring-offset-2 transition active:scale-90",
//             )}
//           >
//             {getInitials(userName)}
//           </Link>
//         </div>
//       </div>
//     </header>
//   );
// }
