
export function Dashboard() {
  return (
    <div className="container py-6">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      <p className="text-muted-foreground">Welcome to your spending overview.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
         <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
            <h3 className="font-semibold leading-none tracking-tight">Total Spent</h3>
            <p className="text-2xl font-bold mt-2">$1,234.56</p>
         </div>
         <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
            <h3 className="font-semibold leading-none tracking-tight">Monthly Budget</h3>
            <p className="text-2xl font-bold mt-2">$2,000.00</p>
         </div>
      </div>
    </div>
  );
}
