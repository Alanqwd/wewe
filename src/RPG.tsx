import React, { useReducer, type AnyActionArg } from "react";
import type { State, Action} from "./Types";
import { History } from "./History";
import { Stats } from "./Stats";
import { Panel } from "./Panel";


export const initialState: State = {
  hp: 100,
  mp: 50,
  strength: 10,
  agility: 10,
  history: [],
};

export default function RPG() {
 const [state, dispatch] = useReducer(reducer, initialState);
 Stats({state});
 Panel({dispatch});

  return (
    <div style={{ fontFamily: "sans-serif", padding: 16 }}>
      <h2>Менеджер характеристик RPG-персонажа</h2>
      <Stats state={state} />
      <Panel dispatch={dispatch} />
    </div>
    


  );
}
function reducer(prevState: State, ...args: AnyActionArg): State {
    throw new Error("Function not implemented.");
}

