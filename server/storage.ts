import { type User, type InsertUser, type Supplier, type InsertSupplier, type Contract, type InsertContract } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllSuppliers(): Promise<Supplier[]>;
  getSupplier(id: string): Promise<Supplier | undefined>;
  createSupplier(supplier: InsertSupplier): Promise<Supplier>;
  updateSupplier(id: string, updates: Partial<InsertSupplier>): Promise<Supplier | undefined>;
  deleteSupplier(id: string): Promise<boolean>;
  
  getAllContracts(): Promise<Contract[]>;
  getContract(id: string): Promise<Contract | undefined>;
  createContract(contract: InsertContract): Promise<Contract>;
  updateContract(id: string, updates: Partial<InsertContract>): Promise<Contract | undefined>;
  deleteContract(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private suppliers: Map<string, Supplier>;
  private contracts: Map<string, Contract>;

  constructor() {
    this.users = new Map();
    this.suppliers = new Map();
    this.contracts = new Map();
    this.seedData();
  }

  private seedData() {
    const supplier1Id = randomUUID();
    const supplier2Id = randomUUID();
    const supplier3Id = randomUUID();

    const supplier1: Supplier = {
      id: supplier1Id,
      name: "科技创新有限公司",
      creditCode: "91110000XXXXXXXXXX",
      address: "北京市朝阳区科技园区100号",
      contactName: "张三",
      contactPhone: "13800138001",
      contactEmail: "zhangsan@tech-innovation.com",
      category: "原材料供应商",
      status: "approved",
      qualifications: ["营业执照.pdf", "ISO9001认证.pdf"],
      createdAt: new Date("2024-01-15"),
    };

    const supplier2: Supplier = {
      id: supplier2Id,
      name: "环球物流集团",
      creditCode: "91310000YYYYYYYYYY",
      address: "上海市浦东新区陆家嘴金融中心88号",
      contactName: "李四",
      contactPhone: "13900139002",
      contactEmail: "lisi@global-logistics.com",
      category: "物流供应商",
      status: "pending",
      qualifications: ["营业执照.pdf"],
      createdAt: new Date("2024-11-10"),
    };

    const supplier3: Supplier = {
      id: supplier3Id,
      name: "优质服务咨询公司",
      creditCode: "91440300ZZZZZZZZZZ",
      address: "深圳市南山区科技园南区18号",
      contactName: "王五",
      contactPhone: "13700137003",
      contactEmail: "wangwu@quality-service.com",
      category: "服务供应商",
      status: "approved",
      qualifications: ["营业执照.pdf", "服务资质证书.pdf", "专业认证.pdf"],
      createdAt: new Date("2024-02-20"),
    };

    this.suppliers.set(supplier1Id, supplier1);
    this.suppliers.set(supplier2Id, supplier2);
    this.suppliers.set(supplier3Id, supplier3);

    const contract1: Contract = {
      id: randomUUID(),
      supplierId: supplier1Id,
      title: "2024年度原材料采购合同",
      contractNumber: "CT-2024-001",
      startDate: "2024-01-01",
      endDate: "2024-12-31",
      amount: 5000000,
      status: "active",
      description: "全年原材料供应协议，包含各类电子元器件及配件",
      attachments: ["合同正本.pdf", "附件清单.xlsx"],
      createdAt: new Date("2024-01-01"),
    };

    const contract2: Contract = {
      id: randomUUID(),
      supplierId: supplier3Id,
      title: "咨询服务框架协议",
      contractNumber: "CT-2024-002",
      startDate: "2024-03-01",
      endDate: "2024-12-15",
      amount: 1200000,
      status: "expiring",
      description: "企业管理咨询及战略规划服务",
      attachments: ["服务协议.pdf"],
      createdAt: new Date("2024-03-01"),
    };

    const contract3: Contract = {
      id: randomUUID(),
      supplierId: supplier1Id,
      title: "设备维护保养合同",
      contractNumber: "CT-2023-015",
      startDate: "2023-06-01",
      endDate: "2024-05-31",
      amount: 800000,
      status: "expired",
      description: "生产设备年度维护保养服务",
      attachments: [],
      createdAt: new Date("2023-06-01"),
    };

    this.contracts.set(contract1.id, contract1);
    this.contracts.set(contract2.id, contract2);
    this.contracts.set(contract3.id, contract3);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllSuppliers(): Promise<Supplier[]> {
    return Array.from(this.suppliers.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getSupplier(id: string): Promise<Supplier | undefined> {
    return this.suppliers.get(id);
  }

  async createSupplier(insertSupplier: InsertSupplier): Promise<Supplier> {
    const id = randomUUID();
    const supplier: Supplier = {
      ...insertSupplier,
      id,
      createdAt: new Date(),
    };
    this.suppliers.set(id, supplier);
    return supplier;
  }

  async updateSupplier(id: string, updates: Partial<InsertSupplier>): Promise<Supplier | undefined> {
    const supplier = this.suppliers.get(id);
    if (!supplier) return undefined;

    const updated: Supplier = {
      ...supplier,
      ...updates,
    };
    this.suppliers.set(id, updated);
    return updated;
  }

  async deleteSupplier(id: string): Promise<boolean> {
    return this.suppliers.delete(id);
  }

  async getAllContracts(): Promise<Contract[]> {
    return Array.from(this.contracts.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getContract(id: string): Promise<Contract | undefined> {
    return this.contracts.get(id);
  }

  async createContract(insertContract: InsertContract): Promise<Contract> {
    const id = randomUUID();
    const contract: Contract = {
      ...insertContract,
      id,
      createdAt: new Date(),
    };
    this.contracts.set(id, contract);
    return contract;
  }

  async updateContract(id: string, updates: Partial<InsertContract>): Promise<Contract | undefined> {
    const contract = this.contracts.get(id);
    if (!contract) return undefined;

    const updated: Contract = {
      ...contract,
      ...updates,
    };
    this.contracts.set(id, updated);
    return updated;
  }

  async deleteContract(id: string): Promise<boolean> {
    return this.contracts.delete(id);
  }
}

export const storage = new MemStorage();
