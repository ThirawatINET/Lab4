import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  borrowRequest,
  returnRequest,
  removeRequest,
} from "../api";
import { USER_ID } from "../user";
import type { Equipment } from "../types";
import "./EquipmentRow.css";

interface RowProps {
  item: Equipment;
}

export function EquipmentRow({ item }: RowProps) {
  const queryClient = useQueryClient();

  const borrow = useMutation({
    mutationFn: (id: number) => borrowRequest(id, USER_ID),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["items"] }),
  });

  const giveBack = useMutation({
    mutationFn: (id: number) => returnRequest(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["items"] }),
  });

  const remove = useMutation({
    mutationFn: (id: number) => removeRequest(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["items"] }),
  });

  const free = item.status === "available";

  const error =
    borrow.error ?? giveBack.error ?? remove.error;

  const isPending =
    borrow.isPending || giveBack.isPending || remove.isPending;

  return (
    <li className={free ? "row free" : "row busy"}>
      {item.name} · {free ? "ว่าง" : `${item.borrowedBy ?? "-"}ยืม`}

      {free ? (
        <button
          type="button"
          onClick={() => borrow.mutate(item.id)}
          disabled={isPending}
        >
          ยืม
        </button>
      ) : (
        <button
          type="button"
          onClick={() => giveBack.mutate(item.id)}
          disabled={isPending}
        >
          คืน
        </button>
      )}

      <button
        type="button"
        onClick={() => remove.mutate(item.id)}
        disabled={isPending}
      >
        ลบ
      </button>

      {error && (
        <span role="alert">
          {error instanceof Error
            ? error.message
            : "เกิดข้อผิดพลาด"}
        </span>
      )}
    </li>
  );
}