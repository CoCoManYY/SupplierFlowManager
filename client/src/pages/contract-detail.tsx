import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { ArrowLeft, Building2, Calendar, FileText, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { StatusBadge } from "@/components/status-badge";
import type { Contract, Supplier } from "@shared/schema";

export default function ContractDetail() {
  const [, params] = useRoute("/contracts/:id");

  const { data: contract, isLoading } = useQuery<Contract>({
    queryKey: ["/api/contracts", params?.id],
    enabled: !!params?.id,
  });

  const { data: suppliers = [] } = useQuery<Supplier[]>({
    queryKey: ["/api/suppliers"],
  });

  const supplier = suppliers.find((s) => s.id === contract?.supplierId);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (!contract) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">未找到合同信息</p>
        <Link href="/contracts">
          <Button className="mt-4" variant="outline">返回列表</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/contracts">
          <Button variant="ghost" size="icon" data-testid="button-back">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold tracking-tight">{contract.title}</h1>
          <p className="text-muted-foreground mt-1">合同详细信息</p>
        </div>
        <StatusBadge status={contract.status} type="contract" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              合同基本信息
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">合同标题</label>
              <p className="mt-1 font-medium" data-testid="text-title">{contract.title}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">合同编号</label>
              <p className="mt-1 font-mono text-sm" data-testid="text-contract-number">{contract.contractNumber}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  开始日期
                </label>
                <p className="mt-1" data-testid="text-start-date">{contract.startDate}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  结束日期
                </label>
                <p className="mt-1" data-testid="text-end-date">{contract.endDate}</p>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                合同金额
              </label>
              <p className="mt-1 text-2xl font-bold" data-testid="text-amount">
                ¥{contract.amount.toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              供应商信息
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {supplier ? (
              <>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">供应商名称</label>
                  <p className="mt-1 font-medium" data-testid="text-supplier-name">{supplier.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">联系人</label>
                  <p className="mt-1">{supplier.contactName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">联系电话</label>
                  <p className="mt-1">{supplier.contactPhone}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">电子邮箱</label>
                  <p className="mt-1">{supplier.contactEmail}</p>
                </div>
                <Link href={`/suppliers/${supplier.id}`}>
                  <Button variant="outline" className="w-full" size="sm" data-testid="button-view-supplier">
                    查看供应商详情
                  </Button>
                </Link>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">供应商信息不可用</p>
            )}
          </CardContent>
        </Card>

        {contract.description && (
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>合同描述</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm whitespace-pre-wrap" data-testid="text-description">{contract.description}</p>
            </CardContent>
          </Card>
        )}

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>合同附件</CardTitle>
          </CardHeader>
          <CardContent>
            {contract.attachments.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">暂无合同附件</p>
            ) : (
              <div className="space-y-2">
                {contract.attachments.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 border rounded-md"
                    data-testid={`attachment-${index}`}
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <span className="text-sm">{file}</span>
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
