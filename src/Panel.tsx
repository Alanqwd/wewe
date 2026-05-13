import { useReducer, type AnyActionArg } from "react";
import type { Action } from "./Types";
import { initialState } from "./RPG";



export function Panel({ dispatch }: { dispatch: React.Dispatch<Action> }) {
    function Reducer(prevState: any, ...args: AnyActionArg) {
        throw new Error("Function not implemented.");
    }

  return (
    <div style={{ marginTop: 12 }}>
      <h3>Панель управления</h3>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        
        <button onClick={() => dispatch({ type: "TAKE_DAMAGE", payload: 10 })}>Атаковать</button>
        <button onClick={() => dispatch({ type: "HEAL", payload: 10 })}>Похилиться</button>
        <button onClick={() => dispatch({ type: "TRAIN", payload: { stat: "strength", value: 5 } })}>Сила</button>
        <button onClick={() => dispatch({ type: "TRAIN", payload: { stat: "agility", value: 5 } })}>Ловкость</button>
        <button onClick={() => dispatch({ type: "LEVEL_UP" })}>Повысить уровень (+5 и силе и к ловкости)</button>
        <button onClick={() => dispatch({ type: "RESET" })}>Сбросить</button>
        if(dispatch == "TAKE_DAMAGE")
        {
            useReducer(Reducer, initialState);
        }
      </div>
    </div>
  );
}