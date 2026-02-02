
export function History() {
  return (
    <div className="container py-6">
      <h1 className="text-3xl font-bold tracking-tight">History</h1>
      <p className="text-muted-foreground">View your transaction history.</p>
       <div className="mt-6 rounded-md border">
          <div className="p-4 text-center text-muted-foreground">
            <p>No transactions yet.</p>
          </div>
       </div>
    </div>
  );
}
