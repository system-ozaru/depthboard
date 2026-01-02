import React from "react";
import { Account } from "@/types/account";
import { Table, TableHeader, TableBody, TableRow, TableHead } from "@/components/ui/DataTable";
import { AccountRow } from "./AccountRow";
import { Checkbox } from "@/components/ui/Checkbox";
import { Plus, RefreshCw } from "lucide-react";

interface AccountsTableProps {
  accounts: Account[];
}

export const AccountsTable = ({ accounts }: AccountsTableProps) => {
  return (
    <div className="rounded-2xl border border-[#E5E5E3] bg-white overflow-x-auto">
      <Table>
        <TableHeader className="bg-[#FAFAF8]">
          <TableRow className="hover:bg-transparent border-[#E5E5E3]">
            <TableHead className="w-[200px]">
              <div className="flex items-center gap-3">
                <Checkbox />
                <span className="flex items-center gap-1 cursor-pointer hover:text-[#1A1A1A]">
                  Account
                </span>
              </div>
            </TableHead>
            <TableHead className="w-[80px] text-center">
              Platform
            </TableHead>
            <TableHead className="text-center whitespace-nowrap">
              Outperforming<br/>Video Rate
            </TableHead>
            <TableHead className="text-center whitespace-nowrap">
              Amount of<br/>Videos Tracked
            </TableHead>
            <TableHead className="text-right whitespace-nowrap">
              Total<br/>Views
            </TableHead>
            <TableHead className="text-right whitespace-nowrap">
              Total<br/>Likes
            </TableHead>
            <TableHead className="text-right whitespace-nowrap">
              Total<br/>Comments
            </TableHead>
            <TableHead className="text-center whitespace-nowrap">
              Average<br/>Engagement Rate
            </TableHead>
            <TableHead className="text-right whitespace-nowrap">
              Average Video<br/>Views
            </TableHead>
            <TableHead className="w-[240px]">
              <div className="flex items-center gap-2">
                Posts Last Week
                <RefreshCw className="h-3 w-3 text-[#A3A3A3]" />
              </div>
            </TableHead>
            <TableHead className="text-right whitespace-nowrap">
              Last Tracked
            </TableHead>
            <TableHead className="w-[40px]">
              <button className="p-1 rounded-lg hover:bg-[#F5F5F3] transition-colors">
                <Plus className="h-4 w-4 text-[#A3A3A3] hover:text-[#1A1A1A]" />
              </button>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {accounts.map((account) => (
            <AccountRow key={account.id} account={account} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
