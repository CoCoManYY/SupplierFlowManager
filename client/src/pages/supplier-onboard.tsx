import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { insertSupplierSchema, type InsertSupplier } from "@shared/schema";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, title: "基本信息", description: "填写公司基本信息" },
  { id: 2, title: "联系方式", description: "填写联系人信息" },
  { id: 3, title: "资质证明", description: "上传资质文件" },
];

const categories = ["原材料供应商", "服务供应商", "设备供应商", "物流供应商", "其他"];

export default function SupplierOnboard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const form = useForm<InsertSupplier>({
    resolver: zodResolver(insertSupplierSchema),
    defaultValues: {
      name: "",
      creditCode: "",
      address: "",
      contactName: "",
      contactPhone: "",
      contactEmail: "",
      category: "",
      status: "pending",
      qualifications: [],
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertSupplier) => {
      return apiRequest("POST", "/api/suppliers", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/suppliers"] });
      toast({
        title: "提交成功",
        description: "供应商入驻申请已提交，等待审核",
      });
      setLocation("/suppliers");
    },
    onError: () => {
      toast({
        title: "提交失败",
        description: "请检查填写的信息后重试",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertSupplier) => {
    createMutation.mutate(data);
  };

  const handleNext = async () => {
    let fieldsToValidate: (keyof InsertSupplier)[] = [];
    
    if (currentStep === 1) {
      fieldsToValidate = ["name", "creditCode", "address", "category"];
    } else if (currentStep === 2) {
      fieldsToValidate = ["contactName", "contactPhone", "contactEmail"];
    }

    const isValid = await form.trigger(fieldsToValidate);
    
    if (isValid) {
      if (currentStep < 3) {
        setCurrentStep(currentStep + 1);
      } else {
        form.handleSubmit(onSubmit)();
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      setLocation("/suppliers");
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">供应商入驻</h1>
        <p className="text-muted-foreground mt-1">填写以下信息完成供应商入驻申请</p>
      </div>

      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            <div className="flex flex-col items-center flex-1">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors",
                  currentStep > step.id
                    ? "bg-primary border-primary text-primary-foreground"
                    : currentStep === step.id
                    ? "border-primary text-primary"
                    : "border-muted text-muted-foreground"
                )}
                data-testid={`step-${step.id}`}
              >
                {currentStep > step.id ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <span className="font-semibold">{step.id}</span>
                )}
              </div>
              <div className="mt-2 text-center">
                <p className="text-sm font-medium">{step.title}</p>
                <p className="text-xs text-muted-foreground hidden sm:block">{step.description}</p>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "h-0.5 flex-1 mx-2 transition-colors",
                  currentStep > step.id ? "bg-primary" : "bg-muted"
                )}
              />
            )}
          </div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{steps[currentStep - 1].title}</CardTitle>
          <CardDescription>{steps[currentStep - 1].description}</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form className="space-y-6">
              {currentStep === 1 && (
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>公司名称 *</FormLabel>
                        <FormControl>
                          <Input placeholder="请输入公司名称" {...field} data-testid="input-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="creditCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>统一社会信用代码 *</FormLabel>
                        <FormControl>
                          <Input placeholder="请输入18位统一社会信用代码" {...field} data-testid="input-credit-code" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>供应商类别 *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-category">
                              <SelectValue placeholder="请选择供应商类别" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {categories.map((cat) => (
                              <SelectItem key={cat} value={cat}>
                                {cat}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>注册地址 *</FormLabel>
                        <FormControl>
                          <Input placeholder="请输入公司注册地址" {...field} data-testid="input-address" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="contactName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>联系人姓名 *</FormLabel>
                        <FormControl>
                          <Input placeholder="请输入联系人姓名" {...field} data-testid="input-contact-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="contactPhone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>联系电话 *</FormLabel>
                        <FormControl>
                          <Input placeholder="请输入联系电话" {...field} data-testid="input-contact-phone" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="contactEmail"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>电子邮箱 *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="请输入电子邮箱" {...field} data-testid="input-contact-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-4">
                  <div className="text-sm text-muted-foreground space-y-2">
                    <p>请准备以下资质证明文件：</p>
                    <ul className="list-disc list-inside space-y-1 ml-2">
                      <li>营业执照副本</li>
                      <li>相关行业资质证书</li>
                      <li>法人身份证明</li>
                    </ul>
                    <p className="mt-4 text-xs">
                      注：资质文件上传功能将在后续版本中提供，当前系统将自动记录您的申请信息。
                    </p>
                  </div>
                </div>
              )}
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={handleBack}
          data-testid="button-back"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          {currentStep === 1 ? "返回列表" : "上一步"}
        </Button>
        <Button
          onClick={handleNext}
          disabled={createMutation.isPending}
          data-testid="button-next"
        >
          {createMutation.isPending ? (
            "提交中..."
          ) : currentStep === 3 ? (
            <>
              <Check className="h-4 w-4 mr-2" />
              提交申请
            </>
          ) : (
            <>
              下一步
              <ArrowRight className="h-4 w-4 ml-2" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
