"use client";

import { useState } from "react";
import { EmptyState } from "@/ui/components/feedback/EmptyState";
import { ErrorState } from "@/ui/components/feedback/ErrorState";
import { Pagination } from "@/ui/components/navigation/Pagination";
import { Icon } from "@/ui/icons";
import { Button } from "@/ui/primitives/button";
import { Typography } from "@/ui/primitives/typography";
import { useCustomerFilters } from "../hooks/useCustomerFilters";
import { useCustomers } from "../hooks/useCustomers";
import type { Customer, CustomerFilters } from "../types";
import { CustomerFormDialog } from "./CustomerFormDialog";
import { CustomerTable, CustomerTableSkeleton } from "./CustomerTable";
import { CustomerToolbar } from "./CustomerToolbar";
import { DeleteCustomerDialog } from "./DeleteCustomerDialog";

interface CustomersContentProps {
  filters: CustomerFilters;
  onFiltersChange: (changes: Partial<CustomerFilters>) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

type FormState = { open: false } | { open: true; customer?: Customer };

export function CustomersScreen() {
  const { filters, setFilters } = useCustomerFilters();
  const [form, setForm] = useState<FormState>({ open: false });
  const [deleting, setDeleting] = useState<Customer>();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Typography variant="headline-md" as="h1">
            Customers
          </Typography>
          <Typography tone="muted">
            Everyone you sell to, in one place.
          </Typography>
        </div>
        <Button onClick={() => setForm({ open: true })}>
          <Icon name="add" />
          Add customer
        </Button>
      </div>

      <CustomerToolbar filters={filters} onChange={setFilters} />

      <CustomersContent
        filters={filters}
        onFiltersChange={setFilters}
        onEdit={(customer) => setForm({ open: true, customer })}
        onDelete={setDeleting}
      />

      <CustomerFormDialog
        open={form.open}
        customer={form.open ? form.customer : undefined}
        onOpenChange={(open) => {
          if (!open) setForm({ open: false });
        }}
      />
      <DeleteCustomerDialog
        customer={deleting}
        onOpenChange={(open) => {
          if (!open) setDeleting(undefined);
        }}
      />
    </div>
  );
}

function CustomersContent({
  filters,
  onFiltersChange,
  onEdit,
  onDelete,
}: CustomersContentProps) {
  const { data, isPending, isError, refetch } = useCustomers(filters);

  if (isPending) return <CustomerTableSkeleton />;
  if (isError) {
    return (
      <ErrorState
        title="Couldn't load customers"
        description="Check your connection and try again."
        onRetry={() => refetch()}
      />
    );
  }

  if (data.items.length === 0) {
    const hasFilters = filters.search !== "" || filters.status !== "all";
    if (!hasFilters) {
      return (
        <EmptyState
          title="No customers yet"
          description="Add your first customer to get started."
        />
      );
    }
    return (
      <EmptyState
        title="No matching customers"
        description="Try a different search or status."
        action={
          <Button
            variant="outline"
            size="sm"
            onClick={() => onFiltersChange({ search: "", status: "all" })}
          >
            Clear filters
          </Button>
        }
      />
    );
  }

  return (
    <>
      <CustomerTable
        customers={data.items}
        onEdit={onEdit}
        onDelete={onDelete}
      />
      <Pagination
        page={data.page}
        totalPages={data.totalPages}
        totalCount={data.totalCount}
        onPageChange={(page) => onFiltersChange({ page })}
        itemLabel={{ one: "customer", other: "customers" }}
      />
    </>
  );
}
