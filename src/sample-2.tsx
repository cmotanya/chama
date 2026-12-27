// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import {
//   faArrowDown,
//   faArrowRight,
//   faArrowUp,
//   faBullseye,
//   faCalendarCheck,
//   faChevronDown,
//   faChartLine,
//   faCoins,
//   faCreditCard,
//   faFileInvoice,
//   faHandHoldingDollar,
//   faMobileScreenButton,
//   faPeopleGroup,
//   faPlus,
//   faWallet,
//   faWarning,
// } from "@fortawesome/free-solid-svg-icons";
// import { createFileRoute, Link } from "@tanstack/react-router";
// import { useBalanceVisibility } from "#/components/balance-visibility";

// export const Route = createFileRoute("/(authed)/(dashboard)/dashboard")({
//   component: DashboardPage,
// });

// const trend = [
//   { month: "Jul", amount: "500K", height: "31%" },
//   { month: "Aug", amount: "800K", height: "47%" },
//   { month: "Sep", amount: "1.0M", height: "60%" },
//   { month: "Oct", amount: "1.2M", height: "70%" },
//   { month: "Nov", amount: "1.45M", height: "83%" },
//   { month: "Dec", amount: "1.65M", height: "94%" },
// ];

// const transactions = [
//   {
//     name: "Monthly Contribution",
//     member: "Mary Wanjiku · M-Pesa",
//     amount: "+ KSh 5,000",
//     time: "Today, 10:24 AM",
//     positive: true,
//   },
//   {
//     name: "Loan Disbursement",
//     member: "John Kamau · Bank Transfer",
//     amount: "− KSh 50,000",
//     time: "Yesterday, 4:15 PM",
//     positive: false,
//   },
//   {
//     name: "Monthly Contribution",
//     member: "Peter Mwangi · M-Pesa",
//     amount: "+ KSh 5,000",
//     time: "Yesterday, 11:03 AM",
//     positive: true,
//   },
// ];

// function SectionHeading({ title, count }: { title: string; count?: string }) {
//   return (
//     <div className="mb-3 flex items-center justify-between gap-3">
//       <h2 className="flex items-center gap-2 text-base font-bold tracking-tight sm:text-lg">
//         {title}
//         {count && (
//           <span className="flex size-5 items-center justify-center rounded-full bg-red-600 text-[10px] text-white">
//             {count}
//           </span>
//         )}
//       </h2>
//       <button
//         className="text-primary inline-flex items-center gap-1 text-xs font-semibold hover:underline"
//         type="button"
//       >
//         View all <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
//       </button>
//     </div>
//   );
// }

// function DashboardPage() {
//   const { user } = Route.useRouteContext();
//   const { hidden: balancesHidden } = useBalanceVisibility();
//   const firstName = user.name.trim().split(/\s+/)[0] || "there";

//   return (
//     <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
//       <div className="border-border bg-card mb-5 flex items-center gap-3 rounded-2xl border px-3 py-3 shadow-sm sm:px-4">
//         <span className="bg-primary-surface text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
//           <FontAwesomeIcon icon={faPeopleGroup} aria-hidden="true" />
//         </span>
//         <div className="min-w-0 flex-1">
//           <p className="truncate text-sm font-bold sm:text-base">
//             Umoja Investment Group
//           </p>
//           <p className="text-muted-foreground text-xs">
//             Administrator · Treasurer
//           </p>
//         </div>
//         <FontAwesomeIcon
//           icon={faChevronDown}
//           className="text-muted-foreground mr-1 text-sm"
//           aria-hidden="true"
//         />
//       </div>

//       <div className="mb-5">
//         <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
//           Good afternoon, {firstName} 👋
//         </h1>
//         <p className="text-muted-foreground mt-1 text-sm">
//           Here’s how your group is performing this month.
//         </p>
//       </div>

//       <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
//         <div className="space-y-4">
//           <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-sky-500 p-5 text-white shadow-lg shadow-blue-900/15 sm:p-6">
//             <div className="absolute -right-7 -bottom-12 size-48 rounded-full border-[28px] border-white/10" />
//             <div className="relative flex items-start gap-4">
//               <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-xl ring-1 ring-white/20">
//                 <FontAwesomeIcon icon={faCoins} aria-hidden="true" />
//               </span>
//               <div>
//                 <p className="text-sm font-semibold text-blue-100">
//                   Total Group Savings
//                 </p>
//                 <PrivateAmount
//                   value="KSh 2,450,000"
//                   hidden={balancesHidden}
//                   className="mt-1 block text-3xl font-extrabold tracking-tight sm:text-4xl"
//                 />
//               </div>
//             </div>
//             <div className="relative mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-1.5 text-xs font-bold shadow-sm sm:text-sm">
//               <FontAwesomeIcon icon={faArrowUp} aria-hidden="true" />
//               <PrivateAmount
//                 value="+12.5% from last month"
//                 hidden={balancesHidden}
//               />
//             </div>
//           </section>

//           <section
//             id="members"
//             aria-label="Group statistics"
//             className="grid scroll-mt-24 grid-cols-2 gap-3"
//           >
//             <StatCard
//               icon={faWallet}
//               label="Available Balance"
//               value="KSh 1,850,000"
//               hidden={balancesHidden}
//               tone="blue"
//             />
//             <StatCard
//               id="loans"
//               icon={faHandHoldingDollar}
//               label="Outstanding Loans"
//               value="KSh 600,000"
//               hidden={balancesHidden}
//               tone="red"
//             />
//             <StatCard
//               icon={faPeopleGroup}
//               label="Total Members"
//               value="32"
//               tone="blue"
//             />
//             <StatCard
//               icon={faChartLine}
//               label="Contribution Rate"
//               value="85%"
//               note="27 of 32 paid"
//               tone="green"
//             />
//           </section>

//           <section
//             id="contributions"
//             className="border-border bg-card scroll-mt-24 rounded-2xl border p-4 shadow-sm sm:p-5"
//           >
//             <SectionHeading title="Contribution Trend" />
//             <div className="relative">
//               <div
//                 aria-hidden={balancesHidden}
//                 className={`border-border flex h-40 gap-2 border-b pl-1 sm:h-48 sm:gap-3 ${balancesHidden ? "blur-[5px] select-none" : ""}`}
//               >
//                 <div className="text-muted-foreground flex flex-col justify-between pb-1 text-[10px]">
//                   <span>2.0M</span>
//                   <span>1.5M</span>
//                   <span>1.0M</span>
//                   <span>500K</span>
//                   <span>0</span>
//                 </div>
//                 <div className="relative flex flex-1 items-end justify-around gap-2 bg-[linear-gradient(to_bottom,transparent_calc(25%-1px),var(--color-border)_25%,transparent_calc(25%+1px),transparent_calc(50%-1px),var(--color-border)_50%,transparent_calc(50%+1px),transparent_calc(75%-1px),var(--color-border)_75%,transparent_calc(75%+1px))] px-1">
//                   {trend.map((item, index) => (
//                     <div
//                       className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5"
//                       key={item.month}
//                     >
//                       <div
//                         className={`w-full max-w-11 rounded-t-md bg-gradient-to-t ${index === trend.length - 1 ? "from-blue-700 to-blue-500" : "from-sky-500 to-blue-400"}`}
//                         style={{ height: item.height }}
//                         title={`${item.month}: ${item.amount}`}
//                       />
//                       <span className="text-muted-foreground pb-1 text-[10px]">
//                         {item.month}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//               {balancesHidden && (
//                 <span className="text-foreground pointer-events-none absolute inset-0 flex items-center justify-center text-sm font-semibold">
//                   Chart blurred
//                 </span>
//               )}
//             </div>
//           </section>
//         </div>

//         <div className="space-y-4">
//           <section className="border-border bg-card rounded-2xl border p-4 shadow-sm sm:p-5">
//             <div className="flex items-start gap-3">
//               <span className="bg-primary-surface text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
//                 <FontAwesomeIcon icon={faBullseye} aria-hidden="true" />
//               </span>
//               <div className="min-w-0 flex-1">
//                 <div className="flex justify-between gap-2 text-xs">
//                   <span className="font-semibold">Group Savings Goal</span>
//                   <PrivateAmount
//                     value="KSh 3,000,000"
//                     hidden={balancesHidden}
//                     className="shrink-0"
//                   />
//                 </div>
//                 <p className="mt-2 text-xl font-extrabold">
//                   <PrivateAmount
//                     value="KSh 2,450,000"
//                     hidden={balancesHidden}
//                   />
//                   <PrivateAmount
//                     value=" (82%)"
//                     hidden={balancesHidden}
//                     className="text-base font-semibold"
//                   />
//                 </p>
//                 <div
//                   className={`mt-2 h-2.5 overflow-hidden rounded-full bg-blue-100 dark:bg-blue-950 ${balancesHidden ? "blur-[5px]" : ""}`}
//                   aria-hidden={balancesHidden}
//                 >
//                   <div className="h-full w-[82%] rounded-full bg-emerald-600" />
//                 </div>
//                 <PrivateAmount
//                   value="KSh 550,000 to reach your target"
//                   hidden={balancesHidden}
//                   className="text-muted-foreground mt-1.5 block text-xs"
//                 />
//               </div>
//             </div>
//           </section>

//           <section className="border-border bg-card rounded-2xl border p-4 shadow-sm sm:p-5">
//             <SectionHeading title="Pending Actions" count="5" />
//             <div className="divide-border divide-y">
//               <ActionRow
//                 icon={faWarning}
//                 tone="amber"
//                 label="5 members with overdue contributions"
//               />
//               <ActionRow
//                 icon={faCalendarCheck}
//                 tone="red"
//                 label="2 loan repayment reminders"
//               />
//               <ActionRow
//                 icon={faFileInvoice}
//                 tone="amber"
//                 label="1 loan application to review"
//               />
//               <ActionRow
//                 icon={faMobileScreenButton}
//                 tone="green"
//                 label="Reconcile 8 new M-Pesa payments"
//               />
//             </div>
//           </section>

//           <section
//             id="transactions"
//             className="border-border bg-card scroll-mt-24 rounded-2xl border p-4 shadow-sm sm:p-5"
//           >
//             <SectionHeading title="Recent Transactions" />
//             <div className="divide-border divide-y">
//               {transactions.map((transaction) => (
//                 <div
//                   className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0"
//                   key={`${transaction.name}-${transaction.member}`}
//                 >
//                   <span
//                     className={`flex size-9 shrink-0 items-center justify-center rounded-full ${transaction.positive ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : "bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-300"}`}
//                   >
//                     <FontAwesomeIcon
//                       icon={transaction.positive ? faArrowDown : faArrowUp}
//                       aria-hidden="true"
//                     />
//                   </span>
//                   <div className="min-w-0 flex-1">
//                     <p className="truncate text-xs font-bold sm:text-sm">
//                       {transaction.name}
//                     </p>
//                     <p className="text-muted-foreground truncate text-[10px] sm:text-xs">
//                       {transaction.member}
//                     </p>
//                   </div>
//                   <div className="shrink-0 text-right">
//                     <p
//                       className={`text-xs font-bold sm:text-sm ${transaction.positive ? "text-emerald-700 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}
//                     >
//                       <PrivateAmount
//                         value={transaction.amount}
//                         hidden={balancesHidden}
//                       />
//                     </p>
//                     <p className="text-muted-foreground text-[10px]">
//                       {transaction.time}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </section>

//           <section className="border-border bg-card rounded-2xl border p-4 shadow-sm sm:p-5">
//             <h2 className="mb-3 text-base font-bold tracking-tight sm:text-lg">
//               Quick Actions
//             </h2>
//             <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
//               <QuickAction
//                 hash="members"
//                 icon={faPlus}
//                 label={
//                   <>
//                     Add
//                     <br />
//                     Member
//                   </>
//                 }
//               />
//               <QuickAction
//                 hash="contributions"
//                 icon={faCoins}
//                 label={
//                   <>
//                     Record
//                     <br />
//                     Contribution
//                   </>
//                 }
//               />
//               <QuickAction
//                 hash="loans"
//                 icon={faHandHoldingDollar}
//                 label={
//                   <>
//                     Approve
//                     <br />
//                     Loan
//                   </>
//                 }
//               />
//               <QuickAction
//                 hash="transactions"
//                 icon={faCreditCard}
//                 label={
//                   <>
//                     Reconcile
//                     <br />
//                     M-Pesa
//                   </>
//                 }
//               />
//             </div>
//           </section>
//           <p className="text-muted-foreground text-center text-[10px]">
//             Dashboard figures are sample data for the design preview.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// function StatCard({
//   id,
//   icon,
//   label,
//   value,
//   note,
//   tone,
//   hidden = false,
// }: {
//   id?: string;
//   icon: typeof faWallet;
//   label: string;
//   value: string;
//   note?: string;
//   tone: "blue" | "red" | "green";
//   hidden?: boolean;
// }) {
//   const tones = {
//     blue: "border-blue-200 bg-blue-50/70 text-blue-700 dark:border-blue-900 dark:bg-blue-950/35 dark:text-blue-300",
//     red: "border-red-200 bg-red-50/70 text-red-600 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300",
//     green: "border-border bg-card text-emerald-600 dark:text-emerald-400",
//   };
//   return (
//     <div
//       id={id}
//       className={`min-w-0 scroll-mt-24 rounded-2xl border p-3.5 sm:p-4 ${tones[tone]}`}
//     >
//       <FontAwesomeIcon
//         icon={icon}
//         className="mb-2 text-xl"
//         aria-hidden="true"
//       />
//       <p className="text-foreground text-xs font-medium sm:text-sm">{label}</p>
//       <PrivateAmount
//         value={value}
//         hidden={hidden}
//         className="text-foreground mt-0.5 block truncate text-lg font-extrabold tracking-tight sm:text-xl"
//       />
//       {note && <p className="text-muted-foreground text-[10px]">{note}</p>}
//     </div>
//   );
// }

// function PrivateAmount({
//   value,
//   hidden,
//   className = "",
// }: {
//   value: string;
//   hidden: boolean;
//   className?: string;
// }) {
//   return (
//     <span className={className}>
//       <span
//         aria-hidden={hidden}
//         className={hidden ? "inline-block blur-[5px] select-none" : undefined}
//       >
//         {value}
//       </span>
//       {hidden && <span className="sr-only">Balance blurred</span>}
//     </span>
//   );
// }

// function ActionRow({
//   icon,
//   label,
//   tone,
// }: {
//   icon: typeof faWarning;
//   label: string;
//   tone: "amber" | "red" | "green";
// }) {
//   const tones = {
//     amber: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
//     red: "bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-300",
//     green:
//       "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
//   };
//   return (
//     <div className="flex items-center gap-3 py-2 first:pt-0 last:pb-0">
//       <span
//         className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${tones[tone]}`}
//       >
//         <FontAwesomeIcon icon={icon} aria-hidden="true" />
//       </span>
//       <span className="min-w-0 flex-1 text-xs font-medium sm:text-sm">
//         {label}
//       </span>
//       <span className="text-muted-foreground text-lg" aria-hidden="true">
//         ›
//       </span>
//     </div>
//   );
// }

// function QuickAction({
//   hash,
//   icon,
//   label,
// }: {
//   hash: string;
//   icon: typeof faPlus;
//   label: React.ReactNode;
// }) {
//   return (
//     <Link
//       to="/dashboard"
//       hash={hash}
//       className="border-border hover:border-primary-surface hover:bg-primary-surface focus-visible:ring-ring text-foreground flex min-h-24 flex-col items-center justify-center gap-2 rounded-xl border px-2 py-3 text-center text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none"
//     >
//       <FontAwesomeIcon
//         icon={icon}
//         className="text-primary text-xl"
//         aria-hidden="true"
//       />
//       {label}
//     </Link>
//   );
// }
