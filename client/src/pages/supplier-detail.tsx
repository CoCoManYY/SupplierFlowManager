import { useQuery, useMutation } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { ArrowLeft, Mail, Phone, MapPin, FileText, Building2, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/status-badge";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Supplier, Contract } from "@shared/schema";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function SupplierDetail() {
  const [, params] = useRoute("/suppliers/:id");
  const { toast } = useToast();

  const { data: supplier, isLoading } = useQuery<Supplier>({
    queryKey: ["/api/suppliers", params?.id],
    enabled: !!params?.id,
  });

  const { data: contracts = [] } = useQuery<Contract[]>({
    queryKey: ["/api/contracts"],
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ status }: { status: string }) => {
      return apiRequest("PATCH", `/api/suppliers/${params?.id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/suppliers", params?.id] });
      queryClient.invalidateQueries({ queryKey: ["/api/suppliers"] });
      toast({
        title: "更新成功",
        description: "供应商状态已更新",
      });
    },
  });

  const supplierContracts = contracts.filter((c) => c.supplierId === params?.id);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (!supplier) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">未找到供应商信息</p>
        <Link href="/suppliers">
          <Button className="mt-4" variant="outline">返回列表</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/suppliers">
          <Button variant="ghost" size="icon" data-testid="button-back">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold tracking-tight">{supplier.name}</h1>
          <p className="text-muted-foreground mt-1">供应商详细信息</p>
        </div>
        <StatusBadge status={supplier.status} type="supplier" />
      </div>

      {supplier.status === "pending" && (
        <div className="flex gap-3">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button data-testid="button-approve">批准</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>确认批准</AlertDialogTitle>
                <AlertDialogDescription>
                  确定要批准供应商 "{supplier.name}" 的入驻申请吗？
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>取消</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => updateStatusMutation.mutate({ status: "approved" })}
                  data-testid="button-confirm-approve"
                >
                  确认批准
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" data-testid="button-reject">
                拒绝
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>确认拒绝</AlertDialogTitle>
                <AlertDialogDescription>
                  确定要拒绝供应商 "{supplier.name}" 的入驻申请吗？
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>取消</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => updateStatusMutation.mutate({ status: "rejected" })}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  data-testid="button-confirm-reject"
                >
                  确认拒绝
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      )}

      <Tabs defaultValue="basic" className="space-y-4">
        <TabsList>
          <TabsTrigger value="basic" data-testid="tab-basic">基本信息</TabsTrigger>
          <TabsTrigger value="contact" data-testid="tab-contact">联系人</TabsTrigger>
          <TabsTrigger value="qualifications" data-testid="tab-qualifications">资质证明</TabsTrigger>
          <TabsTrigger value="contracts" data-testid="tab-contracts">合同记录</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                公司基本信息
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">公司名称</label>
                  <p className="mt-1" data-testid="text-company-name">{supplier.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">供应商类别</label>
                  <p className="mt-1">
                    <Badge variant="secondary" data-testid="text-category">{supplier.category}</Badge>
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">统一社会信用代码</label>
                  <p className="mt-1 font-mono text-sm" data-testid="text-credit-code">{supplier.creditCode}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">注册时间</label>
                  <p className="mt-1 flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    {new Date(supplier.createdAt).toLocaleDateString("zh-CN")}
                  </p>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  注册地址
                </label>
                <p className="mt-1" data-testid="text-address">{supplier.address}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>联系人信息</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">联系人姓名</label>
                  <p className="mt-1" data-testid="text-contact-name">{supplier.contactName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    联系电话
                  </label>
                  <p className="mt-1" data-testid="text-contact-phone">{supplier.contactPhone}</p>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    电子邮箱
                  </label>
                  <p className="mt-1" data-testid="text-contact-email">{supplier.contactEmail}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="qualifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                资质证明文件
              </CardTitle>
            </CardHeader>
            <CardContent>
              {supplier.qualifications.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">暂无资质证明文件</p>
              ) : (
                <div className="space-y-2">
                  {supplier.qualifications.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 border rounded-md"
                      data-testid={`qualification-${index}`}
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
        </TabsContent>

        <TabsContent value="contracts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>关联合同</CardTitle>
            </CardHeader>
            <CardContent>
              {supplierContracts.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">暂无关联合同</p>
              ) : (
                <div className="space-y-3">
                  {supplierContracts.map((contract) => (
                    <Link key={contract.id} href={`/contracts/${contract.id}`}>
                      <div
                        className="flex items-center justify-between p-4 border rounded-md hover-elevate"
                        data-testid={`contract-${contract.id}`}
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-medium">{contract.title}</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            编号: {contract.contractNumber}
                          </p>
                        </div>
                        <div className="ml-4 text-right">
                          <StatusBadge status={contract.status} type="contract" />
                          <p className="text-sm text-muted-foreground mt-1">
                            {contract.startDate} ~ {contract.endDate}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
