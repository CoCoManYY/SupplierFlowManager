import { useQuery } from "@tanstack/react-query";
import { Building2, FileText, Clock, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Supplier, Contract } from "@shared/schema";

function StatCard({
  title,
  value,
  icon: Icon,
  description,
  loading,
}: {
  title: string;
  value: number;
  icon: React.ElementType;
  description: string;
  loading?: boolean;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {loading ? (
          <>
            <Skeleton className="h-8 w-16 mb-1" />
            <Skeleton className="h-4 w-32" />
          </>
        ) : (
          <>
            <div className="text-2xl font-bold" data-testid={`stat-${title}`}>{value}</div>
            <p className="text-xs text-muted-foreground mt-1">{description}</p>
          </>
        )}
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const { data: suppliers = [], isLoading: suppliersLoading } = useQuery<Supplier[]>({
    queryKey: ["/api/suppliers"],
  });

  const { data: contracts = [], isLoading: contractsLoading } = useQuery<Contract[]>({
    queryKey: ["/api/contracts"],
  });

  const pendingSuppliers = suppliers.filter((s) => s.status === "pending").length;
  const expiringContracts = contracts.filter((c) => c.status === "expiring").length;

  const loading = suppliersLoading || contractsLoading;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">仪表盘</h1>
        <p className="text-muted-foreground mt-1">供应商和合同管理概览</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="总供应商数"
          value={suppliers.length}
          icon={Building2}
          description="已注册的供应商总数"
          loading={loading}
        />
        <StatCard
          title="待审核"
          value={pendingSuppliers}
          icon={Clock}
          description="等待审核的供应商"
          loading={loading}
        />
        <StatCard
          title="总合同数"
          value={contracts.length}
          icon={FileText}
          description="已创建的合同总数"
          loading={loading}
        />
        <StatCard
          title="即将到期"
          value={expiringContracts}
          icon={CheckCircle2}
          description="30天内到期的合同"
          loading={loading}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>最近供应商</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : suppliers.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">暂无供应商数据</p>
            ) : (
              <div className="space-y-3">
                {suppliers.slice(0, 5).map((supplier) => (
                  <div
                    key={supplier.id}
                    className="flex items-center justify-between p-3 rounded-md border hover-elevate"
                    data-testid={`recent-supplier-${supplier.id}`}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{supplier.name}</p>
                      <p className="text-sm text-muted-foreground truncate">{supplier.category}</p>
                    </div>
                    <div className="ml-4">
                      <span className="text-xs text-muted-foreground">
                        {new Date(supplier.createdAt).toLocaleDateString("zh-CN")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>最近合同</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : contracts.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">暂无合同数据</p>
            ) : (
              <div className="space-y-3">
                {contracts.slice(0, 5).map((contract) => (
                  <div
                    key={contract.id}
                    className="flex items-center justify-between p-3 rounded-md border hover-elevate"
                    data-testid={`recent-contract-${contract.id}`}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{contract.title}</p>
                      <p className="text-sm text-muted-foreground truncate">编号: {contract.contractNumber}</p>
                    </div>
                    <div className="ml-4 text-right">
                      <p className="text-sm font-medium">¥{contract.amount.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">{contract.endDate}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
