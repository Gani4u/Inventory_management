import { useEffect, useState } from "react";
import { getItems, deleteItem } from "../services/api";
import { RiskItem } from "../types/risk";
import RiskTable from "../components/RiskTable";
import RiskFormModal from "../components/RiskFormModal";

export default function Dashboard() {
  const [items, setItems] = useState<RiskItem[]>([]);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<RiskItem | null>(null);

  const fetchData = async () => {
    const data = await getItems();
    setItems(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id: number) => {
    await deleteItem(id);
    fetchData();
  };

  return (
    <div className="dashboard">
      <div className="header">
        <h2>Risk Register</h2>

        <button
          className="add-btn"
          onClick={() => {
            setSelected(null);
            setOpen(true);
          }}
        >
          + Add Risk
        </button>
      </div>

      <RiskTable
        items={items}
        onEdit={(item) => {
          setSelected(item);
          setOpen(true);
        }}
        onDelete={handleDelete}
      />

      {open && (
        <RiskFormModal
          item={selected}
          onClose={() => {
            setOpen(false);
            fetchData();
          }}
        />
      )}
    </div>
  );
}