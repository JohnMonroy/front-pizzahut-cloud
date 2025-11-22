type PizzaCardProps = {
  name: string;
  price: number;
  onAdd: () => void;
};

export default function PizzaCard({ name, price, onAdd }: PizzaCardProps) {
  return (
    <div
      style={{
        padding: "15px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        margin: "10px",
        width: "200px",
        textAlign: "center",
        background: "white",
      }}
    >
      <h3>{name}</h3>
      <p>S/ {price}</p>

      <button
        onClick={onAdd}
        style={{
          padding: "8px 12px",
          background: "#ff9800",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          color: "white",
          fontWeight: "bold",
        }}
      >
        Agregar
      </button>
    </div>
  );
}
