import React from "react";
import { Button, Card } from "antd";

export default function Corzin({ total, clearCart }) {
  return (
    <Card
      style={{
        width: 500,
        borderRadius: 16,
        background: "#fff0f6",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        textAlign: "center",
        
      }}
    >
      <h4 style={{ marginBottom: 8 }}>🛒 Корзина</h4>
      <b style={{ fontSize: 18, color: "#ff4d6d" }}>
        Жалпы: {total} сом
      </b>
      <br />
    </Card>
  );
}
 