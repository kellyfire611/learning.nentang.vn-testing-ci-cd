import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const products = [
  {
    name: "Laptop Dell Inspiron",
    sku: "DELL-INSP-01",
    price: 18990000,
    stock: 8,
    status: "active",
    description: "Laptop văn phòng phù hợp cho học tập và làm việc.",
  },
  {
    name: "Chuột Logitech M331",
    sku: "LOGI-M331",
    price: 390000,
    stock: 35,
    status: "active",
    description: "Chuột không dây yên tĩnh, dễ dùng cho dân văn phòng.",
  },
  {
    name: "Bàn phím cơ Akko",
    sku: "AKKO-MECH-01",
    price: 1590000,
    stock: 14,
    status: "active",
    description: "Bàn phím cơ layout phổ biến, phù hợp demo nhập liệu.",
  },
  {
    name: "Màn hình LG 24 inch",
    sku: "LG24-FHD",
    price: 2990000,
    stock: 9,
    status: "active",
    description: "Màn hình Full HD 24 inch cho góc làm việc cơ bản.",
  },
  {
    name: "Tai nghe Sony",
    sku: "SONY-HS-01",
    price: 890000,
    stock: 20,
    status: "active",
    description: "Tai nghe chụp tai dùng cho học online và họp trực tuyến.",
  },
  {
    name: "Webcam Logitech C920",
    sku: "LOGI-C920",
    price: 1890000,
    stock: 11,
    status: "active",
    description: "Webcam phổ biến cho demo call video và streaming cơ bản.",
  },
  {
    name: "Ổ cứng SSD Samsung",
    sku: "SAM-SSD-500",
    price: 1750000,
    stock: 17,
    status: "active",
    description: "SSD dung lượng 500GB, phù hợp demo nâng cấp máy tính.",
  },
  {
    name: "USB Sandisk 64GB",
    sku: "SANDISK-64GB",
    price: 210000,
    stock: 50,
    status: "active",
    description: "USB lưu trữ dữ liệu cơ bản cho học viên.",
  },
  {
    name: "Ghế công thái học",
    sku: "CHAIR-ERGO-01",
    price: 3490000,
    stock: 5,
    status: "inactive",
    description: "Ghế hỗ trợ ngồi lâu khi làm việc tại nhà.",
  },
  {
    name: "Balo laptop",
    sku: "BALO-LAPTOP-01",
    price: 490000,
    stock: 24,
    status: "active",
    description: "Balo chống sốc cơ bản cho laptop 15.6 inch.",
  },
];

async function main() {
  await prisma.product.deleteMany();
  await prisma.product.createMany({ data: products });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });