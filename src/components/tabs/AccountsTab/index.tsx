"use client";

import React, { useEffect, useState } from "react";
import { AccountsTable } from "./AccountsTable";
import { Account } from "@/types/account";
import { fetchAccounts } from "@/services/videoDataService";
import { LoadingState } from "@/components/shared/LoadingState";

export default function AccountsTab() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAccounts() {
      setLoading(true);
      const data = await fetchAccounts();
      setAccounts(data);
      setLoading(false);
    }
    loadAccounts();
  }, []);

  if (loading) {
    return <LoadingState message="Loading accounts..." />;
  }

  return (
    <div className="space-y-6">
      <AccountsTable accounts={accounts} />
    </div>
  );
}
