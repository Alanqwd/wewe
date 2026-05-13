import React from "react";
import type { State } from "./Types";


export function Stats({ state }: { state: State }) {
  const overallLevel = Math.floor((state.strength + state.agility) / 10);

  return (
    <div style={{ padding: 12, width: 320 }}>
      <h3>Характеристики</h3>
      <div>ХП: {state.hp}</div>
      <div>Броня: {state.mp}</div>
      <div>Сила: {state.strength}</div>
      <div>Ловкость: {state.agility}</div>
      <div><strong>Общий уровень: </strong> {overallLevel}</div>
      <div style={{ marginTop: 8 }}>
        <strong>История: </strong>
        <ul>
          {state.history.length === 0 ? <li>(Пока что нет действий)</li> : state.history.map((h, i) => <li key={i}>{h}</li>)}
        </ul>
      </div>
    </div>
  );
}