import type { Equipment } from "./types";

// ดึงรายการอุปกรณ์จาก API
export async function getItems(): Promise<Equipment[]> {
  const res = await fetch("/api/items");

  if (!res.ok) {
    throw new Error(`โหลดไม่สำเร็จ (${res.status})`);
  }

  const items: Equipment[] = await res.json();
  return items;
}

// เพิ่มอุปกรณ์
export async function addRequest(name: string): Promise<Equipment> {
  const res = await fetch("/api/items", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });

  if (!res.ok) {
    const data: { message: string } = await res.json();
    throw new Error(data.message);
  }

  const item: Equipment = await res.json();
  return item;
}

// ยืมอุปกรณ์
export async function borrowRequest(
  id: number,
  userId: string,
): Promise<void> {
  const res = await fetch(`/api/items/${id}/borrow`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userId }),
  });

  if (!res.ok) {
    const data: { message: string } = await res.json();
    throw new Error(data.message);
  }
}

// คืนอุปกรณ์
export async function returnRequest(id: number): Promise<void> {
  const res = await fetch(`/api/items/${id}/return`, {
    method: "POST",
  });

  if (!res.ok) {
    const data: { message: string } = await res.json();
    throw new Error(data.message);
  }
}

// ลบอุปกรณ์
export async function removeRequest(id: number): Promise<void> {
  const res = await fetch(`/api/items/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const data: { message: string } = await res.json();
    throw new Error(data.message);
  }
}