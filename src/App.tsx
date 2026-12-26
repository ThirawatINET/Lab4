import { AddForm } from "./components/AddForm";
import { useQuery } from "@tanstack/react-query";
import { getItems } from "./api";
import { EquipmentList } from "./components/EquipmentList";
import { listAvailable } from "./domain/borrowRules";


export default function App() {
  const {
    data: items,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["items"],
    queryFn: getItems,
  });

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>

      <AddForm />

      {isLoading ? (
        <p>กำลังโหลด...</p>
      ) : error ? (
        <p role="alert">
          {error instanceof Error
            ? error.message
            : "เกิดข้อผิดพลาดในการโหลดข้อมูล"}
        </p>
      ) : items ? (
        <>
          <p>
            มีอุปกรณ์ {items.length} รายการ · ว่าง{" "}
            {listAvailable(items).length}
          </p>

          <EquipmentList items={items} />
        </>
      ) : null}
    </main>
  );
}